import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

import { hasAdminEnv } from "@/lib/env";

const SESSION_COOKIE = "fundacionsur_admin_session";
const encoder = new TextEncoder();

function getSecret() {
  if (!process.env.AUTH_SECRET) {
    throw new Error("AUTH_SECRET no configurado.");
  }

  return encoder.encode(process.env.AUTH_SECRET);
}

export function isAdminConfigured() {
  return hasAdminEnv();
}

export function validateAdminCredentials(email: string, password: string) {
  return (
    email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD
  );
}

export async function createAdminSession(email: string) {
  const token = await new SignJWT({ email, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const { payload } = await jwtVerify(token, getSecret());
    return {
      email: String(payload.email),
      role: String(payload.role),
    };
  } catch {
    return null;
  }
}
