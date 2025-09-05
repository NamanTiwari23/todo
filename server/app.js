// ✅ Importing required modules
import express from 'express';        // Express framework for creating the server & APIs
import dotenv from 'dotenv';          // dotenv loads environment variables from .env file
import connectDB from './db/db.js';   // Custom function to connect with MongoDB database
import userRoutes from './routes/user.js'; // User-related routes (register, login, etc.)
import bodyparser from 'body-parser'; // Middleware to parse incoming form data
import todoRoutes from './routes/todo.js'; // Todo-related routes (CRUD for tasks)
import cookieParser from 'cookie-parser'; // Middleware to parse cookies
import cors from "cors";              // Middleware to handle cross-origin requests

// ✅ Initialize the express application
const app = express();

// ✅ Load environment variables from .env file
// Example: process.env.PORT, process.env.MONGO_URI
dotenv.config();

// ✅ Connect to MongoDB using custom connectDB function
// This will use MONGO_URI from .env file to establish DB connection
connectDB();

// ✅ Built-in middleware to parse JSON data from incoming requests
// Without this, `req.body` will be undefined for JSON POST requests
app.use(express.json());

// ✅ Middleware to parse URL-encoded form data (HTML forms)
// `extended: true` allows nested objects (e.g. { user: { name: "John" } })
app.use(bodyparser.urlencoded({ extended: true }));

// ✅ Middleware to parse cookies from incoming HTTP requests
// Now you can access cookies via `req.cookies`
app.use(cookieParser());

// ✅ CORS (Cross-Origin Resource Sharing) setup
// This allows your backend (Node) to communicate with frontend (React/Vite on localhost:5173)
// `credentials: true` ensures cookies/session tokens are included
app.use(cors({
  origin: 'http://localhost:5173', // Frontend origin (React app)
  credentials: true
}));

// ✅ Use imported user routes under `/api/v1/user`
// Example: POST /api/v1/user/register → goes to register controller inside userRoutes
app.use("/api/v1/user", userRoutes);

// ✅ Use imported todo routes under `/api/v1/todo`
// Example: GET /api/v1/todo/all → goes to todo controller inside todoRoutes
app.use("/api/v1/todo", todoRoutes);

// ✅ Define port number
// If .env has PORT variable, use that. Otherwise fallback to 3000
const PORT = process.env.PORT || 3000;

// ✅ Start the Express server
// The server begins listening on the specified port for incoming HTTP requests
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
