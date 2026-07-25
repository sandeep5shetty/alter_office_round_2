import "dotenv/config";
import pg from "pg";
import pool from "./db.js";
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => res.json({ status: "OK" }));

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" })
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`))


