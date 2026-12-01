import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.get("/api/health", (_req, res) => {
res.json({
status: "ok",
db: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
});
});
const PORT = process.env.PORT ?? 5000;
mongoose
.connect(process.env.MONGO_URI as string)
.then(() => {
console.log("MongoDB connected");
app.listen(PORT, () => console.log(`Server running on 
http://localhost:${PORT}`));
})
.catch((err) => {
console.error("MongoDB connection failed:", err);
process.exit(1);
});