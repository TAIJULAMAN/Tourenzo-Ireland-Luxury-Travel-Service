export type UserRole = "USER" | "AGENT" | "ADMIN";

export interface SignupFormData {
  fullName: string;
  email: string;
  contactNumber: string;
  password: string;
  role: UserRole;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface AuthApiResponse<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  token?: string;
  accessToken?: string;
  refreshToken?: string;
}

export interface SignupContentProps {
  initialRole?: UserRole;
  onSuccess?: () => void;
}
