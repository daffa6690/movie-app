import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "default-secret";

export function signJwt(payload: object, expiresIn: string | number = "1d") {
  return jwt.sign(payload, SECRET, { expiresIn } as any);
}

export function verifyJwt<T>(token: string): T | null {
  try {
    return jwt.verify(token, SECRET) as T;
  } catch {
    return null;
  }
}
