import 'dotenv/config';

import express from 'express';
import mongoose from 'mongoose';
import path from 'path';
import cors from "cors";
import { Server } from "socket.io";
import { fileURLToPath } from "url";

import contentRoutesScripts from './routes/contentRoutesScripts.js';
import contentRoutesPdfChildrensBook from './routes/contentRoutesPdfChildrensBook.js';

// ------------------------
const PORT = process.env.PORT || 5000;
const app = express();

// ------------------------
// __dirname fix
// ------------------------
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ------------------------
// Allowed origins
// ------------------------
const allowedOrigins = [
  "http://localhost:4200",
  process.env.FRONTEND_URL
].filter(Boolean);

// ------------------------
// Middleware
// ------------------------
app.use(cors({
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());

app.use('/assets', express.static(path.join(__dirname, 'assets')));

// ------------------------
// DB
// ------------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

// ------------------------
// Routes
// ------------------------
app.use('/api/content', contentRoutesScripts);
app.use('/api/content', contentRoutesPdfChildrensBook);

// ------------------------
// Health check
// ------------------------
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// ------------------------
// Server + Socket
// ------------------------
const server = app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    credentials: true
  }
});

app.set("io", io);