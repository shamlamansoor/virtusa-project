const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Load environment variables from backend/.env first, then root .env.
dotenv.config();
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const routes = require("./routes");
const { closeNeo4jDriver } = require("./neo4j");

const app = express();

// Allow cross-origin frontend requests.
app.use(cors());

// Parse incoming JSON payloads.
app.use(express.json());

// Basic health endpoint for uptime checks.
app.get("/health", (req, res) => {
  res.json({ ok: true, message: "StyleSense SL backend is running" });
});

// Mount feature routes under root and /api for compatibility.
app.use("/", routes);
app.use("/api", routes);

// Centralized error handler for uncaught route errors.
app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = Number(process.env.PORT) || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown closes DB driver and HTTP server cleanly.
async function shutdown() {
  console.log("Shutting down server...");

  try {
    await closeNeo4jDriver();
  } catch (error) {
    console.error("Failed to close Neo4j driver:", error.message);
  }

  server.close(() => {
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
