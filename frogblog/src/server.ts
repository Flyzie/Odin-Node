import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import passport from "./config/auth.js";
import userRoutes from "./routes/UserRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || "your-secret-key",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(passport.initialize());
app.use(passport.session());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use("/user", userRoutes);

app.get("/", (req, res) => {
  if (req.isAuthenticated()) {
    res.json({ message: `Welcome authenticated user! ${req.user.username}` });
  } else res.json({ message: "Welcome unauthenticated user" });
});

app.use(
  (
    err: any,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something went wrong!" });
  }
);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}!`);
});
