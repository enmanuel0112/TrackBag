import { ArrowLeft, Pencil } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteBaggageButton } from "@/components/baggage/DeleteBaggageButton";
import { StatusBadge } from "@/components/baggage/StatusBadge";
import { buttonVariants } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { getCurrentUser } from "@/lib/auth";
import { getBaggageByIdForUser } from "@/lib/baggage";
import { cn, formatDate } from "@/lib/utils";
import type { BaggageStatusValue } from "@/lib/validations";

export default async function BaggageDetailPage({
  params,
}: {
  params: {
    id: string;
  };
}) {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const baggage = await getBaggageByIdForUser(params.id, user.id);

  if (!baggage) {
    notFound();
  }

  const details = [
    ["Codigo", baggage.code],
    ["Pasajero", baggage.ownerName],
    ["Numero de vuelo", baggage.flightNumber],
    ["Origen", baggage.origin],
    ["Destino", baggage.destination],
    ["Registrado", formatDate(baggage.createdAt)],
    ["Actualizado", formatDate(baggage.updatedAt)],
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href="/dashboard/baggage" className="inline-flex items-center gap-2 text-sm font-medium text-primary">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver a equipajes
      </Link>

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle>Equipaje {baggage.code}</CardTitle>
            <CardDescription>Informacion completa del equipaje registrado.</CardDescription>
          </div>
          <StatusBadge status={baggage.status as BaggageStatusValue} />
        </CardHeader>
        <CardContent className="space-y-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            {details.map(([label, value]) => (
              <div key={label} className="rounded-md border border-border p-4">
                <dt className="text-sm font-medium text-muted">{label}</dt>
                <dd className="mt-1 text-base font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>

          <div className="rounded-md border border-border p-4">
            <p className="text-sm font-medium text-muted">Descripcion</p>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-700">
              {baggage.description || "Sin descripcion."}
            </p>
          </div>

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DeleteBaggageButton id={baggage.id} size="md" />
            <Link
              href={`/dashboard/baggage/${baggage.id}/edit`}
              className={cn(buttonVariants({ variant: "primary" }), "w-full sm:w-auto")}
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Editar equipaje
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
