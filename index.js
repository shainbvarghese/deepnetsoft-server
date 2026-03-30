require("dotenv").config();

const { connectDB } = require("./config/db");
const { createApp } = require("./app");
const { seedIfEmpty } = require("./scripts/seed");

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();
  if ((process.env.SEED_DATA || "true").toLowerCase() === "true") {
    await seedIfEmpty();
  }

  const app = createApp();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] listening on :${PORT}`);
  });
}

start().catch((err) => {
  // eslint-disable-next-line no-console
  console.error("[server] failed to start", err);
  process.exit(1);
});

