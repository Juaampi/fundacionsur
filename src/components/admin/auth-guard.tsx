"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type AdminSession = {
  email: string;
  role: string;
};

type AuthGuardProps = {
  children: (session: AdminSession) => ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [session, setSession] = useState<AdminSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(true);

  useEffect(() => {
    async function loadSession() {
      const response = await fetch("/api/auth/session", { cache: "no-store" });
      const payload = (await response.json()) as {
        configured: boolean;
        authenticated: boolean;
        session: AdminSession | null;
      };

      setConfigured(payload.configured);

      if (!payload.configured) {
        setLoading(false);
        return;
      }

      if (!payload.authenticated || !payload.session) {
        router.replace(`/admin/login?next=${encodeURIComponent(pathname)}`);
      } else {
        setSession(payload.session);
      }

      setLoading(false);
    }

    void loadSession();
  }, [pathname, router]);

  if (!configured) {
    return (
      <div className="rounded-[2rem] border border-dashed border-[var(--color-accent)]/35 bg-white p-8 text-sm leading-7 text-[var(--color-muted)]">
        Configurá `ADMIN_EMAIL`, `ADMIN_PASSWORD` y `AUTH_SECRET` para
        habilitar el acceso privado.
      </div>
    );
  }

  if (loading || !session) {
    return (
      <div className="rounded-[2rem] bg-white p-8 text-sm text-[var(--color-muted)] shadow-[0_24px_45px_rgba(13,40,48,0.08)]">
        Verificando acceso...
      </div>
    );
  }

  return <>{children(session)}</>;
}
