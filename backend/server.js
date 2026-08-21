// server.js — Main entry point
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const restaurantsRouter = require("./routes/restaurants");
const tablesRouter = require("./routes/tables");
const reservationsRouter = require("./routes/reservations");
const chatRouter = require("./routes/chat");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/restaurants", restaurantsRouter);
app.use("/api/tables", tablesRouter);
app.use("/api/reservations", reservationsRouter);
app.use("/api/chat", chatRouter);

app.get("/", (req, res) => {
  res.json({ status: "Restaurant Reservation API is running" });
});

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));