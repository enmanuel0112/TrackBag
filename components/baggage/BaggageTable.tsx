import { Eye, Pencil } from "lucide-react";
import Link from "next/link";
import { DeleteBaggageButton } from "@/components/baggage/DeleteBaggageButton";
import { StatusBadge } from "@/components/baggage/StatusBadge";
import { buttonVariants } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import type { BaggageSummary } from "@/lib/baggage";
import { cn, formatDate } from "@/lib/utils";
import type { BaggageStatusValue } from "@/lib/validations";

export function BaggageTable({ baggage }: { baggage: BaggageSummary[] }) {
  if (baggage.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <p className="text-lg font-semibold text-foreground">No hay equipajes registrados</p>
          <p className="max-w-md text-sm text-muted">
            Crea el primer equipaje para comenzar a dar seguimiento basico desde el dashboard.
          </p>
          <Link href="/dashboard/baggage/new" className={buttonVariants({ variant: "primary" })}>
            Crear equipaje
          </Link>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-border bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] border-collapse text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th className="px-4 py-3 font-semibold">Codigo</th>
              <th className="px-4 py-3 font-semibold">Pasajero</th>
              <th className="px-4 py-3 font-semibold">Vuelo</th>
              <th className="px-4 py-3 font-semibold">Ruta</th>
              <th className="px-4 py-3 font-semibold">Estado</th>
              <th className="px-4 py-3 font-semibold">Fecha</th>
              <th className="px-4 py-3 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {baggage.map((item) => (
              <tr key={item.id} className="align-middle">
                <td className="px-4 py-3 font-medium text-foreground">{item.code}</td>
                <td className="px-4 py-3 text-slate-700">{item.ownerName}</td>
                <td className="px-4 py-3 text-slate-700">{item.flightNumber}</td>
                <td className="px-4 py-3 text-slate-700">
                  {item.origin} - {item.destination}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={item.status as BaggageStatusValue} />
                </td>
                <td className="px-4 py-3 text-slate-700">{formatDate(item.createdAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <Link
                      href={`/dashboard/baggage/${item.id}`}
                      className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                      aria-label={`Ver equipaje ${item.code}`}
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      Ver
                    </Link>
                    <Link
                      href={`/dashboard/baggage/${item.id}/edit`}
                      className={cn(buttonVariants({ variant: "secondary", size: "sm" }))}
                      aria-label={`Editar equipaje ${item.code}`}
                    >
                      <Pencil className="h-4 w-4" aria-hidden="true" />
                      Editar
                    </Link>
                    <DeleteBaggageButton id={item.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
