import jwt from "jsonwebtoken";
import { createError } from "../error.js";

export const verifyToken = async (req, res, next) => {
  try {
    if (!req.headers.authorization) {
      return next(createError(401, "You are not authenticated!"));
    }
    const token = req.headers.authorization.split(" ")[1];
    if (!token) return next(createError(401, "You are not authenticated!"));
  const jwtSecret = process.env.JWT_SECRET || process.env.JWT;
  if (!jwtSecret) return next(createError(500, "JWT secret is not set on server"));
  const decode = jwt.verify(token, jwtSecret);
    req.user = decode;
    return next();
  } catch (err) {
    next(err);
  }
};
