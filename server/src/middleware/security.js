// Basic response headers for every request. Never expose orders, .env or server code.
export function securityHeaders(req, res, next) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  if (req.path.startsWith("/assets/")) {
    // Vite's built JS and CSS carry a content hash in the name, so they can be kept for a year.
    const hashed = /^\/assets\/[A-Za-z0-9_.-]+-[\w-]{8,}\.(?:js|css)$/.test(req.path);
    res.setHeader(
      "Cache-Control",
      hashed ? "public, max-age=31536000, immutable" : "public, max-age=86400",
    );
  } else if (req.path.startsWith("/fonts/")) {
    res.setHeader("Cache-Control", "public, max-age=2592000");
  }
  next();
}

export function handleJsonError(err, req, res, next) {
  if (err && (err.type === "entity.parse.failed" || err.type === "entity.too.large"))
    return res.status(400).json({ error: "Please try again." });
  next(err);
}
