"use client";

import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export function DeleteBaggageButton({
  id,
  redirectTo = "/dashboard/baggage",
  size = "sm",
}: {
  id: string;
  redirectTo?: string;
  size?: "sm" | "md";
}) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete() {
    const confirmed = window.confirm("Seguro que deseas eliminar este equipaje?");

    if (!confirmed) {
      return;
    }

    setIsDeleting(true);

    try {
      const response = await fetch(`/api/baggage/${id}`, { method: "DELETE" });

      if (!response.ok) {
        window.alert("No se pudo eliminar el equipaje.");
        return;
      }

      router.push(redirectTo);
      router.refresh();
    } catch {
      window.alert("No se pudo eliminar el equipaje.");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <Button type="button" variant="danger" size={size} onClick={handleDelete} disabled={isDeleting}>
      <Trash2 className="h-4 w-4" aria-hidden="true" />
      {isDeleting ? "Eliminando..." : "Eliminar"}
    </Button>
  );
}
