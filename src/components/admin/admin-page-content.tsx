"use client";

import { AuthGuard } from "@/components/admin/auth-guard";
import { ContentManager } from "@/components/admin/content-manager";

export function AdminPageContent() {
  return <AuthGuard>{(session) => <ContentManager session={session} />}</AuthGuard>;
}
