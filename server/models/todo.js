// ✅ Import mongoose library
// Mongoose is an ODM (Object Data Modeling) library for MongoDB in Node.js.
// 🔹 Why we use it:
//    - MongoDB is schema-less (documents can have random fields), which can get messy.
//    - Mongoose allows us to define a strict Schema (blueprint) for collections.
//    - Provides built-in validation (e.g., required fields, data types).
//    - Provides helper methods for CRUD operations (create, find, update, delete).
//    - Makes working with MongoDB easier by using JavaScript objects as models.
import mongoose from "mongoose";

// ✅ Define a schema for the "Todo" collection
// Schema defines structure (what fields exist, their types, and rules).
const todoSchema = new mongoose.Schema({
    
    // Field: title
    title: {
        type: String,       // Data type: String
        required: true      // Must be present
    },

    // Field: description
    description: {
        type: String,       // Data type: String
        required: true      // Must be present
    }

    // 🔒 More fields can be added later (e.g. status, createdAt, updatedAt, etc.)
});

// ✅ Create a Model from the Schema
// Model = Class representation of the schema + MongoDB collection methods.
// With this model, we can run database queries in an easy way.
// "Todo" → collection name will automatically become "todos".
export const Todo = mongoose.model("Todo", todoSchema);

// ⬆️ Usage of Mongoose in the app:
//   - Define schemas and models for collections
//   - Enforce consistent structure for documents
//   - Perform CRUD operations using simple JS methods instead of raw MongoDB queries
//   - Example:
//        await Todo.create({ title: "Buy milk", description: "2 liters" });
//        const todos = await Todo.find();
