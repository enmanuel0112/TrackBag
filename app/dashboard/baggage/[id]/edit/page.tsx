import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BaggageForm } from "@/components/baggage/BaggageForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { getCurrentUser } from "@/lib/auth";
import { getBaggageByIdForUser } from "@/lib/baggage";

export default async function EditBaggagePage({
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

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link href={`/dashboard/baggage/${baggage.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-primary">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Volver al detalle
      </Link>

      <Card>
        <CardHeader>
          <CardTitle>Editar equipaje</CardTitle>
          <CardDescription>Actualiza los datos y el estado del equipaje.</CardDescription>
        </CardHeader>
        <CardContent>
          <BaggageForm mode="edit" initialData={baggage} />
        </CardContent>
      </Card>
    </div>
  );
}
