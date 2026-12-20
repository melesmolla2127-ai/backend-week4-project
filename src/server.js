import "dotenv/config";
import express from "express";
import itemRoutes from "./routes/itemRoutes.js";
import requestLogger from "./middleware/requestLogger.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(requestLogger);
app.use("/api/items", itemRoutes);

// Handle routes that do not exist.
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Centralized error handler must be last.
app.use(errorHandler);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
