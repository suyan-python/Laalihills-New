// Run: node --test
const test = require('node:test');
const assert = require('node:assert/strict');
Object.assign(process.env, { RESEND_API_KEY: 'test-key', MAIL_FROM: 'Laali Hills <orders@example.com>', ORDERS_TO: 'shop@example.com' }); // read when server.js loads; fetch is replaced in the tests that send
const { hmac, esewaMessage, amountOf, priceOrder, cleanCustomer, esewaReturn, configProblem, dueForRecheck, orderMails, mailOrder, saveOrder, readOrder, orderFile, server } = require('./server.js');
const { DELIVERY } = require('./products.js');
const price = Object.fromEntries(require('./products.js').map(p => [p.id, p.price]));

// The sample outputs printed in eSewa's docs do not reproduce with their own UAT key, so this vector is one
// eSewa's UAT gateway accepted on 27 Nov 2026 (it answers ES104 "Invalid payload signature" to a wrong one).
test('eSewa signature matches one the eSewa UAT gateway accepted', () => {
  const msg = esewaMessage({ total_amount: '3850', transaction_uuid: 'LH-mwy5u3lp-6c6bbf', product_code: 'EPAYTEST' }, 'total_amount,transaction_uuid,product_code');
  assert.equal(msg, 'total_amount=3850,transaction_uuid=LH-mwy5u3lp-6c6bbf,product_code=EPAYTEST');
  assert.equal(hmac('8gBm/:&EnhH.1/q', msg), 'DyPN7y/3DznJcDfXKH2ICefElfYGmB22lB9rGt9j3pY=');
});

test('eSewa amounts with thousands separators compare as numbers', () => {
  assert.equal(amountOf('1,000.0'), 1000);
  assert.equal(amountOf(4550), 4550);
});

test('the server prices the bag from its own list', () => {
  const o = priceOrder({ jhakri: 2, ani: 1 }, 'valley');
  assert.equal(o.subtotal, 2 * price.jhakri + price.ani);
  assert.equal(o.total, o.subtotal + o.delivery);
});

test('delivery is charged by area, and an order without a known area is refused', () => {
  for (const [id, a] of Object.entries(DELIVERY)) {
    const o = priceOrder({ jhakri: 1 }, id);
    assert.deepEqual([o.area, o.delivery, o.total], [a.name, a.price, price.jhakri + a.price]);
  }
  for (const bad of [undefined, '', 'moon', 'toString', '__proto__', 0, {}]) assert.throws(() => priceOrder({ jhakri: 1 }, bad), /where we are delivering/);
});

test('unknown items, odd quantities and empty bags are refused', () => {
  for (const bad of [{ nope: 1 }, { __proto__: 1 }, { jhakri: 0 }, { jhakri: 1.5 }, { jhakri: 21 }, { jhakri: '2' }, {}, null, []]) {
    assert.throws(() => priceOrder(bad, 'valley'), /bag/, JSON.stringify(bad));
  }
});

test('a set the buyer fills is only sold with one of the seven inside, and the order says who', () => {
  assert.throws(() => priceOrder({ 'gift-hero': 1 }, 'valley'));
  assert.throws(() => priceOrder({ 'gift-hero:nobody': 1 }, 'valley'));
  assert.throws(() => priceOrder({ 'jhakri:kala': 1 }, 'valley'));
  const o = priceOrder({ 'gift-hero:kala': 2, 'gift-hero:ani': 1 }, 'valley');
  assert.equal(o.subtotal, 2 * (price['gift-hero'] + price.kala) + price['gift-hero'] + price.ani); // the box and tin, plus what goes inside
  assert.deepEqual(o.lines.map(l => l.name), ['Gift set, hero edition, with Kala', 'Gift set, hero edition, with Ani']);
});

test('checkout needs a full delivery address and a real-looking email', () => {
  assert.throws(() => cleanCustomer({ name: 'A' }));
  const ok = { name: 'A', email: 'a@b.co', phone: '1', address: 'x', city: 'y' };
  assert.equal(cleanCustomer(ok).email, 'a@b.co');
  assert.throws(() => cleanCustomer({ ...ok, email: 'nope' }));
});

test('an eSewa return for an order we never made is refused', async () => {
  const data = Buffer.from(JSON.stringify({ transaction_uuid: '../../server', status: 'COMPLETE' })).toString('base64');
  assert.equal(await esewaReturn(new URLSearchParams({ data })), '/?pay=failed');
  assert.equal(await esewaReturn(new URLSearchParams({ data: 'not-json' })), '/?pay=failed');
});

test('an eSewa reply that does not verify leaves the order open, so a real payment is still found', async () => {
  const order = saveOrder(paid({ id: 'LH-test01-abcdef', status: 'pending', created: new Date().toISOString() }));
  try {
    for (const signature of ['forged', 'é'.repeat(44), undefined]) {
      const data = Buffer.from(JSON.stringify({ transaction_uuid: order.id, status: 'COMPLETE', signed_field_names: 'status', signature })).toString('base64');
      assert.equal(await esewaReturn(new URLSearchParams({ data })), `/?pay=checking&order=${order.id}`);
      assert.equal(dueForRecheck(readOrder(order.id)), true);
    }
  } finally { require('node:fs').rmSync(orderFile(order.id), { force: true }); }
});

test('an address that cannot be parsed gets a 400 and the server keeps running', async () => {
  await new Promise(ok => server.listen(0, ok));
  const get = p => new Promise((ok, fail) => require('node:http').get({ port: server.address().port, path: p }, r => { r.resume(); ok(r.statusCode); }).on('error', fail));
  try {
    assert.equal(await get('//'), 400);
    assert.equal(await get('/api/config'), 200);
  } finally { server.close(); }
});

test('the shop refuses to start on settings that would take test money or strand payers', () => {
  const live = { PAYMENTS: 'live', PUBLIC_URL: 'https://laalihills.com', KHALTI_SECRET_KEY: 'k' };
  assert.equal(configProblem({}), null);
  assert.equal(configProblem({ PAYMENTS: 'test' }), null);
  assert.equal(configProblem(live), null);
  assert.match(configProblem({ PAYMENTS: 'Live' }), /"test" or "live"/);
  assert.match(configProblem({ ...live, PUBLIC_URL: undefined }), /PUBLIC_URL/);
  assert.match(configProblem({ ...live, PUBLIC_URL: 'http://localhost:8787' }), /PUBLIC_URL/);
  assert.match(configProblem({ ...live, KHALTI_SECRET_KEY: '' }), /eSewa|Khalti/);
});

test('open orders are asked about again, for a limited time', () => {
  const now = Date.parse('2027-01-10T12:00:00Z'), ago = h => new Date(now - h * 3600e3).toISOString();
  assert.equal(dueForRecheck({ status: 'pending', method: 'esewa', created: ago(1) }, now), true);
  assert.equal(dueForRecheck({ status: 'pending', method: 'esewa', created: ago(3) }, now), false);
  assert.equal(dueForRecheck({ status: 'checking', method: 'khalti', pidx: 'p', created: ago(23) }, now), true);
  assert.equal(dueForRecheck({ status: 'checking', method: 'khalti', pidx: 'p', created: ago(25) }, now), false);
  assert.equal(dueForRecheck({ status: 'pending', method: 'khalti', created: ago(1) }, now), false); // Khalti never gave a payment id
  for (const status of ['paid', 'failed', 'cancelled', 'toString']) assert.equal(dueForRecheck({ status, method: 'esewa', created: ago(1) }, now), false);
  assert.equal(dueForRecheck(null, now), false);
});

const paid = over => ({ id: 'LH-test00-abcdef', created: '2027-01-10T12:00:00Z', status: 'paid', method: 'esewa', ref: 'R1', test: false, ...priceOrder({ jhakri: 2 }, 'outside'),
  customer: { name: 'Asha', email: 'asha@example.com', phone: '98', address: 'Lakeside 6', city: 'Pokhara', country: 'Nepal' }, giftMessage: null, ...over });

test('a paid order writes to the buyer and to the shop, with the address and the full total', () => {
  const { buyer, shop } = orderMails(paid());
  assert.deepEqual([buyer.to, buyer.reply_to], [['asha@example.com'], 'shop@example.com']);
  assert.deepEqual([shop.to, shop.reply_to], [['shop@example.com'], 'asha@example.com']);
  const total = (2 * price.jhakri + DELIVERY.outside.price).toLocaleString('en-IN');
  for (const m of [buyer, shop]) for (const part of ['2 × Jhakri', DELIVERY.outside.name, `Total paid: Rs ${total}`, 'Lakeside 6', 'Pokhara']) assert.ok(m.text.includes(part), part);
  assert.doesNotMatch(buyer.text, /gift/i);
  assert.match(orderMails(paid({ giftMessage: 'For you' })).shop.text, /Message card: For you/);
  assert.match(orderMails(paid({ test: true })).shop.subject, /^TEST/);
});

test('emails that fail are tried again without a second copy, and never break the order', async () => {
  const real = global.fetch, log = console.error, sent = [];
  console.error = () => {};
  const order = saveOrder(paid());
  try {
    global.fetch = async () => ({ ok: false, status: 500, text: async () => 'down' });
    await mailOrder(order);
    assert.equal(readOrder(order.id).mailed, undefined);
    global.fetch = async () => { throw new Error('no network'); };
    await mailOrder(order);
    assert.equal(readOrder(order.id).mailed, undefined);
    global.fetch = async (url, o) => { sent.push(o.headers['Idempotency-Key']); return { ok: true }; };
    await mailOrder(readOrder(order.id));
    assert.deepEqual(sent.sort(), [`${order.id}-buyer`, `${order.id}-shop`]);
    assert.deepEqual([readOrder(order.id).mailed, readOrder(order.id).status], [true, 'paid']);
  } finally { global.fetch = real; console.error = log; require('node:fs').rmSync(orderFile(order.id), { force: true }); }
});
