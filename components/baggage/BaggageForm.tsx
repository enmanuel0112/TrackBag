"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/Button";
import { FormMessage } from "@/components/ui/FormMessage";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { mapFieldErrors } from "@/lib/form-errors";
import { cn } from "@/lib/utils";
import { baggageSchema, baggageStatuses, type BaggageStatusValue } from "@/lib/validations";
import { statusLabels } from "@/components/baggage/StatusBadge";
import type { BaggageSummary } from "@/lib/baggage";

type ApiResponse = {
  success: boolean;
  message: string;
  errors?: Array<{ field: string; message: string }>;
  data?: {
    baggage?: {
      id: string;
    };
  };
};

type FormValues = {
  code: string;
  ownerName: string;
  flightNumber: string;
  origin: string;
  destination: string;
  status: BaggageStatusValue;
  description: string;
};

function getInitialValues(initialData?: BaggageSummary): FormValues {
  return {
    code: initialData?.code ?? "",
    ownerName: initialData?.ownerName ?? "",
    flightNumber: initialData?.flightNumber ?? "",
    origin: initialData?.origin ?? "",
    destination: initialData?.destination ?? "",
    status: (initialData?.status as BaggageStatusValue | undefined) ?? "REGISTERED",
    description: initialData?.description ?? "",
  };
}

export function BaggageForm({
  mode,
  initialData,
}: {
  mode: "create" | "edit";
  initialData?: BaggageSummary;
}) {
  const router = useRouter();
  const [values, setValues] = useState<FormValues>(() => getInitialValues(initialData));
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function updateValue(field: keyof FormValues, value: string) {
    setValues((current) => ({
      ...current,
      [field]: field === "status" ? (value as BaggageStatusValue) : value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");
    setFieldErrors({});

    const parsed = baggageSchema.safeParse(values);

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
      const response = await fetch(mode === "create" ? "/api/baggage" : `/api/baggage/${initialData?.id}`, {
        method: mode === "create" ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        setFormError(result.message || "No se pudo guardar el equipaje.");
        setFieldErrors(mapFieldErrors(result.errors));
        return;
      }

      const baggageId = result.data?.baggage?.id ?? initialData?.id;
      router.push(baggageId ? `/dashboard/baggage/${baggageId}` : "/dashboard/baggage");
      router.refresh();
    } catch {
      setFormError("No se pudo guardar el equipaje. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="code">Codigo</Label>
          <Input
            id="code"
            value={values.code}
            onChange={(event) => updateValue("code", event.target.value)}
            placeholder="TB-001"
          />
          <FormMessage>{fieldErrors.code}</FormMessage>
        </div>

        <div className="space-y-2">
          <Label htmlFor="ownerName">Nombre del pasajero</Label>
          <Input
            id="ownerName"
            value={values.ownerName}
            onChange={(event) => updateValue("ownerName", event.target.value)}
            placeholder="Nombre completo"
          />
          <FormMessage>{fieldErrors.ownerName}</FormMessage>
        </div>

        <div className="space-y-2">
          <Label htmlFor="flightNumber">Numero de vuelo</Label>
          <Input
            id="flightNumber"
            value={values.flightNumber}
            onChange={(event) => updateValue("flightNumber", event.target.value)}
            placeholder="DO123"
          />
          <FormMessage>{fieldErrors.flightNumber}</FormMessage>
        </div>

        <div className="space-y-2">
          <Label htmlFor="status">Estado</Label>
          <Select id="status" value={values.status} onChange={(event) => updateValue("status", event.target.value)}>
            {baggageStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </Select>
          <FormMessage>{fieldErrors.status}</FormMessage>
        </div>

        <div className="space-y-2">
          <Label htmlFor="origin">Origen</Label>
          <Input
            id="origin"
            value={values.origin}
            onChange={(event) => updateValue("origin", event.target.value)}
            placeholder="Santo Domingo"
          />
          <FormMessage>{fieldErrors.origin}</FormMessage>
        </div>

        <div className="space-y-2">
          <Label htmlFor="destination">Destino</Label>
          <Input
            id="destination"
            value={values.destination}
            onChange={(event) => updateValue("destination", event.target.value)}
            placeholder="Madrid"
          />
          <FormMessage>{fieldErrors.destination}</FormMessage>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripcion</Label>
        <Textarea
          id="description"
          value={values.description}
          onChange={(event) => updateValue("description", event.target.value)}
          placeholder="Color, marca, notas o detalles importantes."
        />
        <FormMessage>{fieldErrors.description}</FormMessage>
      </div>

      <FormMessage>{formError}</FormMessage>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Link href="/dashboard/baggage" className={cn(buttonVariants({ variant: "secondary" }), "w-full sm:w-auto")}>
          Cancelar
        </Link>
        <Button className="w-full sm:w-auto" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Guardando..." : mode === "create" ? "Crear equipaje" : "Guardar cambios"}
        </Button>
      </div>
    </form>
  );
}
