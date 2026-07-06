import { ArrowRight, Briefcase, CheckCircle2, Plane, Plus } from "lucide-react";
import Link from "next/link";
import { BaggageTable } from "@/components/baggage/BaggageTable";
import { buttonVariants } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { getCurrentUser } from "@/lib/auth";
import { getDashboardData } from "@/lib/baggage";

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const data = await getDashboardData(user.id);
  const inTransit = data.statusCounts.IN_TRANSIT ?? 0;
  const delivered = data.statusCounts.DELIVERED ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted">Resumen</p>
          <h2 className="text-2xl font-semibold text-foreground">Bienvenido, {user.name}</h2>
        </div>
        <Link href="/dashboard/baggage/new" className={buttonVariants({ variant: "primary" })}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nuevo equipaje
        </Link>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-primary">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm text-muted">Total registrados</p>
              <p className="text-2xl font-semibold text-foreground">{data.total}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-orange-50 text-orange-600">
              <Plane className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm text-muted">En transito</p>
              <p className="text-2xl font-semibold text-foreground">{inTransit}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-green-50 text-success">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm text-muted">Entregados</p>
              <p className="text-2xl font-semibold text-foreground">{delivered}</p>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Equipajes recientes</h3>
          <Link href="/dashboard/baggage" className="inline-flex items-center gap-1 text-sm font-medium text-primary">
            Ver todos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <BaggageTable baggage={data.recent} />
      </section>
    </div>
  );
}
