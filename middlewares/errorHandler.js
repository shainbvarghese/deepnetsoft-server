function notFoundHandler(req, res) {
  res.status(404).json({ error: "Not found" });
}

function errorHandler(err, req, res, next) {
  // eslint-disable-next-line no-console
  console.error("[server] error:", err);

  const status = err.statusCode || 500;
  const message = err.message || "Internal server error";

  // Avoid leaking stack traces.
  res.status(status).json({ error: message });
}

module.exports = { notFoundHandler, errorHandler };

