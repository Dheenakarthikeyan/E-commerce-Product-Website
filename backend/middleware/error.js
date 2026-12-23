import HandleError from "../helper/hadleError.js";

const errorMiddleware = (err, req, res, next) => {
    
    err.statusCode = err.statusCode || 500;
    err.message = err.message || "Internal Server Error";

    // Duplicate key error mongoDB
    if (err.code === 11000) {
        const field = Object.keys(err.keyValue)[0];
        const value = err.keyValue[field];

        const message = `${field} '${value}' is already registered`;
        err = new HandleError(message, 400);
    }

    // Wrong JWT error
    if (err.name === "JsonWebTokenError") {
        const message = "JSON Web Token is invalid. Try again";
        err = new HandleError(message, 401);
    }

    // JWT EXPIRE error
    if (err.name === "TokenExpiredError") {
        const message = "JSON Web Token has expired. Try again";
        err = new HandleError(message, 401);
    }

    res.status(err.statusCode).json({
        success: false,
        message: err.message,

    });
};

export default errorMiddleware;