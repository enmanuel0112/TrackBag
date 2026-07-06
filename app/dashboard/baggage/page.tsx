import { Plus } from "lucide-react";
import Link from "next/link";
import { BaggageTable } from "@/components/baggage/BaggageTable";
import { buttonVariants } from "@/components/ui/Button";
import { getCurrentUser } from "@/lib/auth";
import { getBaggageForUser } from "@/lib/baggage";

export default async function BaggagePage() {
  const user = await getCurrentUser();

  if (!user) {
    return null;
  }

  const baggage = await getBaggageForUser(user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-muted">CRUD de equipajes</p>
          <h2 className="text-2xl font-semibold text-foreground">Equipajes</h2>
        </div>
        <Link href="/dashboard/baggage/new" className={buttonVariants({ variant: "primary" })}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          Nuevo equipaje
        </Link>
      </div>

      <BaggageTable baggage={baggage} />
    </div>
  );
}
