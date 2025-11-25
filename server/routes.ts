import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import bcrypt from "bcrypt";
import { body, validationResult } from "express-validator";
import { authenticateToken, requireRole, generateToken, type AuthRequest } from "./middleware/auth";
import { insertUserSchema, loginSchema } from "@shared/schema";

const SALT_ROUNDS = 10;

export async function registerRoutes(app: Express): Promise<Server> {
  // Registration endpoint - ALWAYS creates user role, never allows client to set admin
  app.post(
    "/api/auth/register",
    [
      body("name").trim().isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
      body("email").isEmail().withMessage("Please enter a valid email address"),
      body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
    ],
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      try {
        const { name, email, password } = req.body;

        // Validate with Zod schema (client-facing, no role allowed)
        const validationResult = insertUserSchema.safeParse({ name, email, password });
        if (!validationResult.success) {
          return res.status(400).json({ error: validationResult.error.errors[0].message });
        }

        // Check if user already exists
        const existingUser = await storage.getUserByEmail(email);
        if (existingUser) {
          return res.status(400).json({ error: "Email already registered" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

        // Create user with forced "user" role - never trust client input for role
        const user = await storage.createUser({
          name,
          email,
          password: hashedPassword,
          role: "user", // ALWAYS user for public registration
        });

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        // Generate JWT token
        const token = generateToken(userWithoutPassword);

        res.status(201).json({
          token,
          user: userWithoutPassword,
        });
      } catch (error: any) {
        console.error("Registration error:", error);
        res.status(500).json({ error: "Registration failed" });
      }
    }
  );

  // Login endpoint
  app.post(
    "/api/auth/login",
    [
      body("email").isEmail().withMessage("Please enter a valid email address"),
      body("password").notEmpty().withMessage("Password is required"),
    ],
    async (req: Request, res: Response) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ error: errors.array()[0].msg });
      }

      try {
        const { email, password } = req.body;

        // Validate with Zod schema
        const validationResult = loginSchema.safeParse({ email, password });
        if (!validationResult.success) {
          return res.status(400).json({ error: validationResult.error.errors[0].message });
        }

        // Find user
        const user = await storage.getUserByEmail(email);
        if (!user) {
          return res.status(401).json({ error: "Invalid email or password" });
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
          return res.status(401).json({ error: "Invalid email or password" });
        }

        // Remove password from response
        const { password: _, ...userWithoutPassword } = user;

        // Generate JWT token
        const token = generateToken(userWithoutPassword);

        res.json({
          token,
          user: userWithoutPassword,
        });
      } catch (error: any) {
        console.error("Login error:", error);
        res.status(500).json({ error: "Login failed" });
      }
    }
  );

  // Logout endpoint (client-side handles token removal, but endpoint for consistency)
  app.post("/api/auth/logout", authenticateToken, async (req: AuthRequest, res: Response) => {
    res.json({ message: "Logged out successfully" });
  });

  // Get current user (protected route)
  app.get("/api/auth/me", authenticateToken, async (req: AuthRequest, res: Response) => {
    res.json({ user: req.user });
  });

  // Dashboard route (protected, any authenticated user)
  app.get("/api/dashboard", authenticateToken, async (req: AuthRequest, res: Response) => {
    res.json({
      message: "Welcome to your dashboard",
      user: req.user,
    });
  });

  // Admin route - Get all users (protected, admin only)
  app.get("/api/admin/users", authenticateToken, requireRole("admin"), async (req: AuthRequest, res: Response) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error: any) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Failed to fetch users" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
