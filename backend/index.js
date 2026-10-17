import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { connectDB } from "./config/db.js";
import { startCleanupCron } from "./services/cronService.js";
import authRoutes from "./routes/authRoute.js";
import aiRoutes from "./routes/aiRoute.js";
import { errorHandler, notFound } from "./middlewares/errorHandler.js";
import { authLimiter } from "./middlewares/rateLimiter.js";

const app = express();
app.set('trust proxy', 1);
const PORT = process.env.PORT || 8080;

// Connect to MongoDB
connectDB();

// Start the cleanup cron job (drops inactive MySQL upload tables every 30 min)
startCleanupCron();

// Security middleware
app.use(helmet());
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
    .split(",")
    .map((o) => o.trim());

app.use(cors({
    origin: (origin, cb) => {
        if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
        cb(new Error("Not allowed by CORS"));
    },
    credentials: true
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Welcome route
app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: "Welcome to SQL AI Agent Server",
        version: "1.0.0"
    });
});

// Auth routes with rate limiting
app.use('/auth', authLimiter, authRoutes);

// AI routes
app.use('/api/ai', aiRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on Port ${PORT}`);
});