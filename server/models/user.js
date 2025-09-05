// Import the mongoose library which helps us interact with MongoDB
import mongoose from "mongoose";

// Define a schema for the 'User' collection
// A schema outlines the structure of documents stored in a MongoDB collection
const userSchemaa = new mongoose.Schema({
    
    // 'fullname' field must be a string and is required (cannot be empty)
    fullname: {
        type: String,       // Data type: String
        required: true      // Makes this field mandatory
    },

    // 'email' field must also be a string and is required
    email: {
        type: String,
        required: true
    },

    // 'password' field must be a string and is required
    password: {
        type: String,
        required: true
    }
});

// Create a Mongoose model named "User" using the schema defined above
// A model is like a class representing the collection and allows us to interact with it
export const User = mongoose.model("User", userSchemaa);
// This creates (or connects to) a MongoDB collection called 'users' (Mongoose auto-pluralizes it)
