import { users, type User, type InsertUserWithRole, type UserWithoutPassword } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

// Storage interface for authentication system
export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUserWithRole): Promise<User>;
  getAllUsers(): Promise<UserWithoutPassword[]>;
}

// PostgreSQL-backed storage implementation
export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUserWithRole): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllUsers(): Promise<UserWithoutPassword[]> {
    const allUsers = await db.select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
    }).from(users);
    return allUsers;
  }
}

export const storage = new DatabaseStorage();
