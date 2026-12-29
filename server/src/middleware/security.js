// Basic response headers for every request. Never expose orders, .env or server code.
export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  if (req.path.startsWith("/assets/"))
    res.setHeader("Cache-Control", "public, max-age=86400");
  next();
}

export function handleJsonError(err, req, res, next) {
  if (err && (err.type === "entity.parse.failed" || err.type === "entity.too.large"))
    return res.status(400).json({ error: "Please try again." });
  next(err);
}
