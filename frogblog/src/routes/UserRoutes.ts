import express from "express";
import UserController, {
  validateLogin,
  validateRegistration,
} from "../controllers/UserController.js";

const router = express.Router();

router.post("/login", validateLogin, UserController.login);
router.post("/new", validateRegistration, UserController.registerUser);
router.get("/:id", UserController.getUserById);

export default router;
