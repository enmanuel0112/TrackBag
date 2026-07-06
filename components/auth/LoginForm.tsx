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
import { loginSchema } from "@/lib/validations";

type ApiResponse = {
  success: boolean;
  message: string;
  errors?: Array<{ field: string; message: string }>;
};

export function LoginForm({ nextPath }: { nextPath?: string }) {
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
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };
    const parsed = loginSchema.safeParse(values);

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
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        setFormError(result.message || "No se pudo iniciar sesion.");
        setFieldErrors(mapFieldErrors(result.errors));
        return;
      }

      router.push(nextPath || "/dashboard");
      router.refresh();
    } catch {
      setFormError("No se pudo iniciar sesion. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md shadow-soft">
      <CardHeader>
        <CardTitle>Iniciar sesion</CardTitle>
        <CardDescription>Accede para administrar tus equipajes.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="email">Correo electronico</Label>
            <Input id="email" name="email" type="email" autoComplete="email" placeholder="tu@email.com" />
            <FormMessage>{fieldErrors.email}</FormMessage>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contrasena</Label>
            <Input id="password" name="password" type="password" autoComplete="current-password" />
            <FormMessage>{fieldErrors.password}</FormMessage>
          </div>

          <FormMessage>{formError}</FormMessage>

          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Entrando..." : "Entrar"}
          </Button>
        </form>

        <p className="mt-5 text-center text-sm text-muted">
          No tienes cuenta?{" "}
          <Link className="font-medium text-primary hover:text-primary-dark" href="/auth/register">
            Crear cuenta
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
