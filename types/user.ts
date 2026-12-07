export interface UserProfile {
  id: string;
  name?: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  role?: "USER" | "ADMIN" | "DRIVER" | string;
  avatarUrl?: string;
  profileImage?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface AuthSession {
  user: UserProfile | null;
  token: string | null;
  refreshToken?: string | null;
  isAuthenticated: boolean;
}
