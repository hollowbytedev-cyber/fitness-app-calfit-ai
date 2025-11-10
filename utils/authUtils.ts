import { jwtDecode } from "jwt-decode";

interface JWTPayload {
  exp: number;
}

export function isTokenExpired(token: string): boolean {
  if (!token) return true;

  try {
    const decoded = jwtDecode<JWTPayload>(token);
    const now = Math.floor(Date.now() / 1000);
    return decoded.exp < now;
  } catch (error) {
    console.error("Failed to decode token:", error);
    return true;
  }
}
