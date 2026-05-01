import { Suspense } from "react";

import { AdminLoginForm } from "@/components/admin/admin-login-form";

export default function AdminLoginPage() {
  return (
    <main className="page-shell flex min-h-screen items-center justify-center px-4">
      <Suspense
        fallback={
          <div className="surface-card w-full max-w-md rounded-[2rem] p-8 text-sm text-white/70">
            Cargando acceso...
          </div>
        }
      >
        <AdminLoginForm />
      </Suspense>
    </main>
  );
}
