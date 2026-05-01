import type { Metadata } from "next";

import { AdminPageContent } from "@/components/admin/admin-page-content";

export const metadata: Metadata = {
  title: "Admin",
  description: "Panel privado para administrar materiales y contenidos de clase.",
};

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[var(--color-paper)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AdminPageContent />
      </div>
    </main>
  );
}
