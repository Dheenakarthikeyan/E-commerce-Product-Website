import HandleError from "./hadleError.js";
import jwt from "jsonwebtoken"
import userModel from "../model/userModel.js";


export const verifyUser = async (req, res, next) => {
  const { token } = req.cookies;

  if (!token) {
    return next(new HandleError("Access denied. Please login", 401));
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);

    if (!decode) {
      return next(new HandleError("Token expired. Please login again", 401));
    }

    req.user = await userModel.findById(decode?.id);

    if (!req.user) {
      return next(new HandleError("User not found", 401));
    }

    next();
  } catch (err) {
    return next(new HandleError("Invalid or expired token. Please login again", 401));
  }
};

export const roleBasedAccess = (...roles) => {
  return (req, res, next) => {

    console.log(req.user); // debug

    if (!req.user) {
      return next(new HandleError("User not authenticated", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new HandleError(
          `Role ${req.user.role} is not allowed to access this resource`,
          403
        )
      );
    }

    next();
  };
};