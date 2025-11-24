import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { ToastProvider } from "@/components/providers/toast-provider";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 bg-muted/30 p-4 md:p-8">{children}</main>
      <ToastProvider />
    </div>
  );
}
