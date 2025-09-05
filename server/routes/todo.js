// ✅ Importing required modules
import express from 'express';  
import { createTodo, deleteTodo, updateTodo } from '../controllers/todo.js'; // Controllers (logic for CRUD operations)
import { getAllTodos } from '../controllers/todo.js'; // Another controller function (read operation)
import isAuthenticated from '../middleware/isAuthenticated.js'; // Middleware to check if user is logged in (cookie/session check)

// ✅ Create a new router object from Express
const router = express.Router();

// ✅ Define routes for "Todo" resource

// Route: POST /api/v1/todo/
// Creates a new Todo
// Only accessible if user is authenticated (checked via cookies in isAuthenticated)
router.route("/").post(isAuthenticated, createTodo);

// Route: GET /api/v1/todo/
// Fetches all todos of the authenticated user
router.route("/").get(isAuthenticated, getAllTodos);

// Route: PUT /api/v1/todo/:todoId
// Updates a todo by ID (todoId comes from req.params.todoId)
// Only accessible if user is authenticated
router.route("/:todoId").put(isAuthenticated, updateTodo);

// Route: DELETE /api/v1/todo/:todoId
// Deletes a todo by ID (todoId comes from req.params.todoId)
// Only accessible if user is authenticated
router.route("/:todoId").delete(isAuthenticated, deleteTodo);

// ✅ Export the router so it can be used in server.js (mounted at /api/v1/todo)
export default router;
