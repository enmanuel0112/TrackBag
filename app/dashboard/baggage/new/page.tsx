import { BaggageForm } from "@/components/baggage/BaggageForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";

export default function NewBaggagePage() {
  return (
    <div className="mx-auto max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle>Nuevo equipaje</CardTitle>
          <CardDescription>Completa la informacion para registrar un equipaje.</CardDescription>
        </CardHeader>
        <CardContent>
          <BaggageForm mode="create" />
        </CardContent>
      </Card>
    </div>
  );
}
