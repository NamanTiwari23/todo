// Import the Todo model so we can interact with the 'todos' collection in MongoDB
import { Todo } from '../models/todo.js';
//THESE ALL ARE REST API 
// -----------------------------
// ✅ Create Todo Controller
// -----------------------------
export const createTodo = async (req, res) => {
    try {
        // Destructure title and description from the request body (sent by client)
        const { title, description } = req.body;

        // If either title or description is missing, send a 400 Bad Request response
        if (!title || !description) {
            return res.status(400).json({ message: "All fields are required" });
        }

        // Create a new Todo object using the model
        const todo = new Todo({
            title,
            description
        });

        // Save the new todo to the database
        todo.save();

        // Respond with 201 Created and the newly created todo
      return res.status(201).json({
      success: true, // ✅ Added success flag
      message: "Todo created successfully",
      todo,
    });

    } catch (error) {
        // Log any error that occurs and send a 500 Internal Server Error response
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// -----------------------------
// ✅ Get All Todos Controller
// -----------------------------
export const getAllTodos = async (req, res) => {
    try {
        // Fetch all todos from the database
        const todos = await Todo.find();

        // Respond with the list of todos
        return res.status(200).json({
            success: true,
            message: "Todos fetched successfully",
            todos
        });

    } catch (error) {
        // Handle errors and send a 500 Internal Server Error response
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


// -----------------------------
// ✅ Update Todo Controller
// -----------------------------
export const updateTodo = async (req, res) => {
    try {
        // Extract todoId from route parameters (e.g., /todo/:todoId)
        const todoId = req.params.todoId;

        // Get updated title and description from the request body
        const { title, description } = req.body;

        // Update the todo using Mongoose's findByIdAndUpdate
        // { new: true } returns the updated document
        const todo = await Todo.findByIdAndUpdate(todoId, { title, description }, { new: true });

        // Save updated todo (though findByIdAndUpdate already saves it, this ensures consistency)
        await todo.save();

        // Respond with success and the updated todo
        return res.status(200).json({
            message: "Todo updated successfully",
            todo
        });

    } catch (error) {
        // Log errors and return 500 Internal Server Error
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};


export const deleteTodo = async (req, res) => {
    try{
        const todoId = req.params.todoId;
        await Todo.findByIdAndDelete(todoId);
        return res.status(200).json({
            message: "Todo deleted successfully"
        });
    }catch(error){
        console.error(error);
        return res.status(500).json({message:"Internal server error"});
    }
}