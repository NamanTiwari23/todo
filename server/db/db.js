// 📦 Importing the mongoose library
// Mongoose is an ODM (Object Data Modeling) library that:
//   - Lets us define schemas and models for MongoDB collections
//   - Provides built-in validation and cleaner APIs for CRUD operations
//   - Simplifies handling of relationships between data
import mongoose from 'mongoose';

// ℹ️ Why async function?
// Database connections take time (network calls). 
// Using async/await ensures Node.js doesn’t block other code while waiting for MongoDB.
 
// 🧠 Defining an asynchronous function to connect to MongoDB
const connectDB = async () => {
    try {
        // 🔌 Attempting to connect to MongoDB using Mongoose
        // mongoose.connect() returns a promise, so we use 'await' here
        // process.env.MONGO_URI comes from your .env file (e.g., "mongodb://localhost:27017/mydb")
        await mongoose.connect(process.env.MONGO_URI);

        // ✅ If connection is successful → this message logs in console
        console.log('✅ Database connected successfully');
    } catch (error) {
        // ❌ If there’s any error (e.g., MongoDB not running, wrong URI, network failure)
        // it will be caught here
        console.error(`❌ Error connecting to the database: ${error.message}`);
        
        // Optional: Kill the app if DB connection fails
        // process.exit(1); ensures the server won’t run without DB
        // process.exit(1);
    }
}

// 📤 Exporting connectDB
// This function can be imported in your main server file (e.g., app.js)
// Usage: call connectDB() before starting the server
export default connectDB;
