import { storage } from "./storage";
import bcrypt from "bcrypt";

const SALT_ROUNDS = 10;

async function seedAdmin() {
  try {
    // Check if admin already exists
    const existingAdmin = await storage.getUserByEmail("admin@example.com");
    
    if (existingAdmin) {
      console.log("Admin user already exists");
      return;
    }

    // Create admin user
    const hashedPassword = await bcrypt.hash("admin123", SALT_ROUNDS);
    
    const admin = await storage.createUser({
      name: "Admin User",
      email: "admin@example.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("Admin user created successfully:");
    console.log("Email: admin@example.com");
    console.log("Password: admin123");
    console.log("Role:", admin.role);
  } catch (error) {
    console.error("Error seeding admin:", error);
    process.exit(1);
  }
}

seedAdmin().then(() => {
  console.log("Seed completed");
  process.exit(0);
});
