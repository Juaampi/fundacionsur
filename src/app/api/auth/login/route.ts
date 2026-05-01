import { NextResponse } from "next/server";

import {
  createAdminSession,
  isAdminConfigured,
  validateAdminCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      { error: "Configurá ADMIN_EMAIL, ADMIN_PASSWORD y AUTH_SECRET." },
      { status: 500 },
    );
  }

  const body = (await request.json()) as {
    email?: string;
    password?: string;
  };

  if (!body.email || !body.password) {
    return NextResponse.json(
      { error: "Email y contraseña son obligatorios." },
      { status: 400 },
    );
  }

  if (!validateAdminCredentials(body.email, body.password)) {
    return NextResponse.json(
      { error: "Credenciales inválidas." },
      { status: 401 },
    );
  }

  await createAdminSession(body.email);

  return NextResponse.json({ ok: true });
}
