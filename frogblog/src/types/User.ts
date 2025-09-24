export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

export interface UserWithoutPassword {
  id: number;
  username: string;
  email: string;
  created_at: Date;
}

export interface RegisterUserRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
