import { Badge } from "@/components/ui/Badge";
import type { BaggageStatusValue } from "@/lib/validations";

export const statusLabels: Record<BaggageStatusValue, string> = {
  REGISTERED: "Registrado",
  CHECKED_IN: "Facturado",
  IN_TRANSIT: "En transito",
  ARRIVED: "Arribado",
  DELIVERED: "Entregado",
  LOST: "Perdido",
  DAMAGED: "Danado",
};

const statusVariants: Record<BaggageStatusValue, React.ComponentProps<typeof Badge>["variant"]> = {
  REGISTERED: "blue",
  CHECKED_IN: "slate",
  IN_TRANSIT: "orange",
  ARRIVED: "yellow",
  DELIVERED: "green",
  LOST: "red",
  DAMAGED: "red",
};

export function StatusBadge({ status }: { status: BaggageStatusValue }) {
  return <Badge variant={statusVariants[status]}>{statusLabels[status]}</Badge>;
}
