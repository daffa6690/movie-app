import { prisma } from "../lib/client";
import { hashPassword, comparePassword } from "../utils/hash";
import { signJwt } from "../utils/jwt";

export async function registerUser(email: string, password: string, name?: string) {
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) throw new Error("Email already used");

  const hash = await hashPassword(password);
  const user = await prisma.user.create({
    data: { email, password: hash, name },
  });

  return { id: user.id, email: user.email, name: user.name };
}

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid credentials");

  const ok = await comparePassword(password, user.password);
  if (!ok) throw new Error("Invalid credentials");

  const token = signJwt({ sub: user.id, email: user.email });
  return { token };
}
