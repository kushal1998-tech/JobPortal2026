const jwt = require('jsonwebtoken');

const isAuthenticated = async (req, res, next) => {
    try {
        console.log("Cookies:", req.cookies);

        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({
                message: "Unauthorized access",
                success: false
            });
        }

        const decode = jwt.verify(token, process.env.JWT_SECRET);

        req.id = decode.userId;
        next();

    } catch (err) {
        console.log(err);
        return res.status(401).json({
            message: "Invalid or expired token",
            success: false
        });
    }
};

module.exports = isAuthenticated;