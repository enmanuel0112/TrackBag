import { ArrowRight, Briefcase, ShieldCheck, TabletSmartphone } from "lucide-react";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { buttonVariants } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export default async function HomePage() {
  const user = await getCurrentUser();

  return (
    <main className="min-h-screen px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl flex-col">
        <header className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold text-foreground">TrackBag</span>
          </Link>
          <div className="flex items-center gap-2">
            {user ? (
              <Link href="/dashboard" className={buttonVariants({ variant: "primary", size: "sm" })}>
                Dashboard
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <>
                <Link href="/auth/login" className={buttonVariants({ variant: "secondary", size: "sm" })}>
                  Entrar
                </Link>
                <Link href="/auth/register" className={buttonVariants({ variant: "primary", size: "sm" })}>
                  Crear cuenta
                </Link>
              </>
            )}
          </div>
        </header>

        <section className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-primary-dark">
              Gestion simple de equipajes
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-normal text-foreground sm:text-5xl">
              TrackBag
            </h1>
            <p className="mt-5 text-lg leading-8 text-muted">
              Registra usuarios, protege el dashboard y administra equipajes con estados claros, validaciones y una
              interfaz responsive hecha en Next.js.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={user ? "/dashboard" : "/auth/register"} className={buttonVariants({ variant: "primary", size: "lg" })}>
                {user ? "Ir al dashboard" : "Comenzar"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/auth/login" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                Iniciar sesion
              </Link>
            </div>
          </div>

          <Card className="overflow-hidden shadow-soft">
            <CardContent className="p-0">
              <div className="border-b border-border bg-slate-50 px-5 py-4">
                <p className="text-sm font-medium text-muted">Panel operativo</p>
                <h2 className="mt-1 text-xl font-semibold text-foreground">Seguimiento de equipajes</h2>
              </div>
              <div className="space-y-4 p-5">
                {[
                  ["TB-001", "En transito", "SDQ - MAD"],
                  ["TB-002", "Arribado", "PUJ - JFK"],
                  ["TB-003", "Entregado", "STI - MIA"],
                ].map(([code, status, route]) => (
                  <div key={code} className="flex items-center justify-between rounded-md border border-border p-4">
                    <div>
                      <p className="font-semibold text-foreground">{code}</p>
                      <p className="text-sm text-muted">{route}</p>
                    </div>
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-primary-dark">
                      {status}
                    </span>
                  </div>
                ))}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-md border border-border p-4">
                    <ShieldCheck className="mb-3 h-5 w-5 text-success" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">Rutas protegidas</p>
                    <p className="mt-1 text-sm text-muted">Sesion con cookie HttpOnly.</p>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <TabletSmartphone className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
                    <p className="text-sm font-medium text-foreground">Responsive</p>
                    <p className="mt-1 text-sm text-muted">Listo para desktop y mobile.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
