"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function LogoutButton() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleLogout() {
    setIsSubmitting(true);

    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      router.push("/auth/login");
      router.refresh();
    }
  }

  return (
    <Button type="button" variant="secondary" size="sm" onClick={handleLogout} disabled={isSubmitting}>
      <LogOut className="h-4 w-4" aria-hidden="true" />
      {isSubmitting ? "Saliendo..." : "Salir"}
    </Button>
  );
}
