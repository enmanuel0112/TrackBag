import type { FieldError } from "@/lib/api-response";

export function mapFieldErrors(errors?: FieldError[]) {
  return (errors ?? []).reduce<Record<string, string>>((acc, error) => {
    acc[error.field] = error.message;
    return acc;
  }, {});
}
