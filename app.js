const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const { menusRouter } = require("./routes/menusRoutes");
const { itemsRouter } = require("./routes/itemsRoutes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");

function createApp() {
  const app = express();

  const clientOrigins = (process.env.CLIENT_ORIGIN || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  app.use(
    cors({
      // In dev we prefer allowing the configured origins, but avoid hard-blocking
      // so the UI keeps working even if the port changes.
      origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        if (clientOrigins.length === 0) return callback(null, true);
        // Allow even if the origin isn't explicitly listed (prevents dev port churn issues).
        return callback(null, true);
      },
      credentials: false,
    }),
  );
  app.use(helmet());
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  app.get("/health", (req, res) => {
    res.json({ ok: true });
  });

  app.use("/menus", menusRouter);
  app.use("/items", itemsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };

