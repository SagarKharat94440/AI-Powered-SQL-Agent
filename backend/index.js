import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import { startCleanupCron } from "./services/cronService.js";
import app from "./app.js";

const PORT = process.env.PORT || 8080;

// Connect to MongoDB
connectDB();

// Start the cleanup cron job (drops inactive MySQL upload tables every 30 min)
startCleanupCron();

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});