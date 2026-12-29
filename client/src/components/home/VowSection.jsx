import { Icon } from "../ui/Icon.jsx";

export default function VowSection() {
  return (
    <section className="vow">
      <ul className="foot__promise wrap" aria-label="With every order">
        <li className="reveal" style={{ "--i": "0" }}>
          <Icon name="altitude" />
          <h3>Named, never blended</h3>
          <p>District, altitude and harvest on every pack.</p>
        </li>
        <li className="reveal" style={{ "--i": "1" }}>
          <Icon name="gift" />
          <h3>Ready to give</h3>
          <p>
            {
              "Every gift box closes with the seal. Add your own words at checkout."
            }
          </p>
        </li>
        <li className="reveal" style={{ "--i": "2" }}>
          <Icon name="delivery" />
          <h3>Sent with care</h3>
          <p>Packed by hand, in a mailer sealed with our tape.</p>
        </li>
        <li className="reveal" style={{ "--i": "3" }}>
          <Icon name="origin" />
          <h3>Across Nepal</h3>
          <p>One to seven working days after it leaves us.</p>
        </li>
      </ul>
    </section>
  );
}
