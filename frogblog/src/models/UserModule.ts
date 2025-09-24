import pool from "../config/db.js";
import { User, UserWithoutPassword } from "../types/User.js";

export async function registerUser(
  username: string,
  email: string,
  password_hash: string
): Promise<UserWithoutPassword> {
  const query = `
    INSERT INTO users (username, email, password_hash) 
    VALUES ($1, $2, $3)
    RETURNING id, username, email, created_at`;

  const result = await pool.query(query, [username, email, password_hash]);
  return result.rows[0] as UserWithoutPassword;
}

export async function getUserById(userId: number): Promise<User | null> {
  const query = `
    SELECT id, username, email, password_hash, created_at
    FROM users
    WHERE id = $1`;

  const result = await pool.query(query, [userId]);
  return (result.rows[0] as User) || null;
}
