"use client";

import { useEffect } from "react";
import { toast } from "sonner";

interface ErrorBoundaryProps {
  error?: Error | null;
  message?: string;
}

export function ErrorToast({ error, message }: ErrorBoundaryProps) {
  useEffect(() => {
    if (error || message) {
      toast.error(message || error?.message || "An error occurred");
    }
  }, [error, message]);

  return null;
}
