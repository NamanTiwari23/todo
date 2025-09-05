// ✅ Import express so we can use its routing features
import express from 'express';

// ✅ Import the controller functions that contain business logic
// register → handles new user registration
// login → handles user login
import { login, register } from '../controllers/user.js';

// ✅ Import logout controller (separately imported here)
import { logout } from '../controllers/user.js';

// ✅ Create a router instance from Express
// Instead of writing all routes in app.js, we define them here and export
const router = express.Router();

// ✅ Define a POST route for user registration
// Endpoint: POST /api/v1/user/register
// When a POST request is made here, the `register` controller runs
router.route("/register").post(register);

// ✅ Define a POST route for user login
// Endpoint: POST /api/v1/user/login
// When a POST request is made here, the `login` controller runs
router.route("/login").post(login);

// ✅ Define a GET route for user logout
// Endpoint: GET /api/v1/user/logout
// When a GET request is made here, the `logout` controller runs
router.route("/logout").get(logout);

// ✅ Export the router so it can be mounted in app.js
// In app.js: app.use("/api/v1/user", userRoutes);
export default router;
