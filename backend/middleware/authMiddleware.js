const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
    try {

        // Get token from headers
        const token = req.header("Authorization");

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Access Denied. No Token Provided."
            });
        }

        // Remove "Bearer "
        const jwtToken = token.startsWith("Bearer ")
            ? token.split(" ")[1]
            : token;

        // Verify token
        const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);

        // Store user info
        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid or Expired Token."
        });
    }
};

module.exports = verifyToken;