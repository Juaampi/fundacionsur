import { Suspense } from "react";

import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--color-paper)] px-4">
      <Suspense
        fallback={
          <div className="w-full max-w-md rounded-[2rem] bg-white p-8 text-sm text-[var(--color-muted)] shadow-[0_28px_60px_rgba(13,40,48,0.10)]">
            Cargando acceso...
          </div>
        }
      >
        <AdminLoginForm />
      </Suspense>
    </main>
  );
}
