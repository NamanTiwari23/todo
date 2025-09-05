// Import the User model that interacts with the MongoDB 'users' collection
import { User } from "../models/user.js";

// Import jsonwebtoken for creating and signing JWTs (used for authentication)
import jwt from "jsonwebtoken";

// Import bcryptjs for hashing and comparing passwords securely
import bcrypt from "bcryptjs";

// -----------------------------
// Register controller
// -----------------------------
export const register = async (req, res) => {
  try {
    // Destructure fullname, email and password from the request body
    // Expectation: client sends { fullname, email, password } in JSON body
    const { fullname, email, password } = req.body;

    // Basic validation: ensure all required fields are present
    // If any field missing, respond with HTTP 400 (Bad Request)
    if (!fullname || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if a user with this email already exists in the database
    // findOne({ email }) searches the users collection for a document with this email
    const user = await User.findOne({ email });

    // If a user is found, prevent duplicate registration and return 400
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the plain-text password before saving to DB
    // bcrypt.hash(password, 10) returns a hashed password using 10 salt rounds
    // (More rounds = slower hashing = stronger against brute force; 10 is common)
    const hashedpass = await bcrypt.hash(password, 10);

    // Create a new user document in MongoDB using the User model
    // We store the hashed password (never store plain-text passwords)
    await User.create({
      fullname,
      email,
      password: hashedpass,
    });

    // Respond with HTTP 201 (Created) and a success message
    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    // If any unexpected error occurs, log it for debugging and send 500 response
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// -----------------------------
// Login controller
// -----------------------------
export const login = async (req, res) => {
  try {
    // Destructure email and password from request body
    const { email, password } = req.body;

    // Validate presence of required fields
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Look up the user by email in the database
    // If no user is found, return a generic error (do not reveal which field is wrong)
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "incorrrect email or password" });
    }

    // Compare the provided password with the hashed password stored in DB
    // bcrypt.compare returns true if password matches
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({ message: "incorrect email or password" });
    }

    // Create a JSON Web Token (JWT) with the user's ID as payload
    // Payload: { userId: user._id }
    // Secret: process.env.JWT_SECRET (must be set in your .env file)
    // expiresIn: "1d" means the token will expire in 24 hours
    // Note: jwt.sign returns the token synchronously when no callback is provided,
    // so `await` is not necessary, but it's harmless here.
    const token = await jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Define one day in milliseconds for cookie expiry (used by cookie maxAge)
    const oneDay = 1000 * 60 * 60 * 24; // 86,400,000 ms = 24 hours

    // Send the token to the client via an HTTP-only cookie for safer storage
    // Cookie options:
    // - httpOnly: true → not accessible via client-side JavaScript (protects from XSS)
    // - sameSite: "strict" → prevents the cookie from being sent on some cross-site requests (helps CSRF)
    // - maxAge: cookie lifetime in ms (here set to one day)
    // In production, also set `secure: true` to send cookie only over HTTPS.
    return res
      .status(200) // 200 OK
      .cookie("jwt", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: oneDay,
        // secure: true // <-- uncomment in production (requires HTTPS)
      })
      .json({
        message: "Login successful",
        // Note: JSON key has a space -> client must access it as response["welcome back"]
        "welcome back": user.fullname,
      });
  } catch (error) {
    // Log and return internal server error on unexpected failures
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// -----------------------------
// Logout controller
// -----------------------------
export const logout = async (req, res) => {
  try {
    // Clear the JWT cookie by setting it to an empty string and maxAge to 0
    // This tells the browser to remove the cookie immediately
    return res
      .status(200)
      .cookie("jwt", "", {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 0, // expire immediately
        // secure: true // <-- consider in production
      })
      .json({
        success: true, // included success flag for client-side checks
        message: "Logout successful",
      });
  } catch (error) {
    // Handle unexpected errors
    console.error(error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};
