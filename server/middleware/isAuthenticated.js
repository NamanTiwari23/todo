// ✅ Import the jsonwebtoken library
// jsonwebtoken helps us generate & verify JWTs (JSON Web Tokens) for authentication
import jwt from 'jsonwebtoken';

// ✅ Define an asynchronous middleware function
// Middleware = function that runs before your route/controller
// Here, it checks if the user is authenticated
const isAuthenticated = async (req, res, next) => {
    try {
        // ✅ Extract the token from cookies
        // When a user logs in, we usually set a cookie (e.g., "jwt")
        // That cookie is sent automatically with every request
        const token = req.cookies.jwt;

        // ✅ If no token exists → user is not logged in
        if (!token) {
            return res.status(401).json({ message: "You are not authenticated" });
        }

        // ✅ Verify the token using the secret stored in your .env file
        // This ensures:
        //   1. Token is valid
        //   2. Token has not expired
        //   3. Token was signed using the same secret
        const decode = await jwt.verify(token, process.env.JWT_SECRET);

        // ✅ If decode failed (e.g., expired or invalid token)
        if (!decode) {
            return res.status(401).json({ message: "Invalid token" });
        }

        // ✅ If token is valid → attach userId from token to the request object
        // This allows protected routes to know which user is making the request
        req.id = decode.userId;

        // ✅ Pass control to the next middleware/route handler
        next();
    } catch (error) {
        // ✅ If something unexpected goes wrong (like invalid signature, server crash, etc.)
        console.log(error);
        res.status(500).json({ message: "Something went wrong" });
    }
}

// ✅ Export the middleware
// You’ll use this in your routes to protect them
export default isAuthenticated;
