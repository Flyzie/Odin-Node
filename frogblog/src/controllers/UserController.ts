import { Request, Response, NextFunction } from "express";
import { registerUser, getUserById } from "../models/UserModule.js";
import { body, validationResult } from "express-validator";
import passport from "../config/auth.js";
import bcrypt from "bcrypt";
import { RegisterUserRequest } from "../types/User.js";

export const validateRegistration = [
  body("username")
    .trim()
    .isLength({ min: 3, max: 20 })
    .withMessage("Username must be 3-20 characters")
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage("Username can only contain letters, numbers, and underscores"),

  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("password")
    .isLength({ min: 6, max: 128 })
    .withMessage("Password must be 6-128 characters"),
];

export const validateLogin = [
  body("email")
    .trim()
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),

  body("password").notEmpty().withMessage("Password is required"),
];

export default class UserController {
  static async registerUser(
    req: Request<RegisterUserRequest>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          errors: errors.array(),
        });
        return;
      }

      const { username, email, password } = req.body;

      //tu powinna być walidacja czy email istnieje, ale nie chce mi się, na dolę ten kod 23505 to kod postgresowy który to zwróci jak tak będzie

      const password_hash = await bcrypt.hash(password, 10);

      const newUser = await registerUser(username, email, password_hash);

      res.status(201).json({
        message: "User registered successfully",
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email,
        },
      });
    } catch (error: any) {
      if (error.code === "23505") {
        res.status(409).json({
          error: "Username or email already exists",
        });
        return;
      }
      next(error);
    }
  }

  static login(req: Request, res: Response, next: NextFunction): void {
    passport.authenticate("local", {
      successRedirect: "/",
      failureRedirect: "/",
      failureFlash: true,
    })(req, res, next);
  }

  static async getUserById(
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> {
    try {
      if (!req.isAuthenticated()) {
        res.status(401).json({
          error: "You have to be authenticated to call this endpoint",
        });
        return;
      }

      const { id } = req.params;

      if (!id || isNaN(Number(id))) {
        res.status(400).json({
          error: "Valid user ID is required",
        });
        return;
      }

      const user = await getUserById(Number(id));

      if (!user) {
        res.status(404).json({
          error: "User not found",
        });
        return;
      }

      const { password_hash, ...userWithoutPassword } = user;

      res.status(200).json({
        message: "User retrieved successfully",
        user: userWithoutPassword,
      });
    } catch (error: any) {
      next(error);
    }
  }
}
