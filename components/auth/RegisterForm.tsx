"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { FormMessage } from "@/components/ui/FormMessage";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { mapFieldErrors } from "@/lib/form-errors";
import { registerSchema } from "@/lib/validations";

type ApiResponse = {
  success: boolean;
  message: string;
  errors?: Array<{ field: string; message: string }>;
};

export function RegisterForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setFieldErrors({});

    const formData = new FormData(event.currentTarget);
    const values = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      confirmPassword: String(formData.get("confirmPassword") ?? ""),
    };
    const parsed = registerSchema.safeParse(values);

    if (!parsed.success) {
      setFieldErrors(
        parsed.error.issues.reduce<Record<string, string>>((acc, issue) => {
          acc[issue.path.join(".")] = issue.message;
          return acc;
        }, {}),
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        setFormError(result.message || "No se pudo crear la cuenta.");
        setFieldErrors(mapFieldErrors(result.errors));
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setFormError("No se pudo crear la cuenta. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md shadow-soft">
      <CardHeader>
        <CardTitle>Crear cuenta</CardTitle>
        <CardDescription>Registra tu usuario para comenzar a usar TrackBag.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Nombre</Label>
            <Input id="name" name="name" autoComplete="name" placeholder="Tu nombre" />
            <FormMessage>{fieldErrors.name}</FormMessage>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Correo electronico</Label>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="tu@email.com" />
            <FormMessage>{fieldErrors.email}</FormMessage>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contrasena</Label>
            <Input id="password" name="password" type="password" autoComplete="new-password" />
            <FormMessage>{fieldErrors.password}</FormMessage>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar contrasena</Label>
            <Input id="confirmPassword" name="confirmPassword" type="password" autoComplete="new-password" />
            <FormMessage>{fieldErrors.confirmPassword}</FormMessage>
          </div>

          <FormMessage>{formError}</FormMessage>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Creando..." : "Crear cuenta"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          Ya tienes cuenta?{" "}
          <Link className="font-medium text-primary hover:text-primary-dark" href="/auth/login">
            Iniciar sesion
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
