import { z } from "zod";

export const baggageStatuses = [
  "REGISTERED",
  "CHECKED_IN",
  "IN_TRANSIT",
  "ARRIVED",
  "DELIVERED",
  "LOST",
  "DAMAGED",
] as const;

const requiredText = (field: string, max = 120) =>
  z
    .string()
    .trim()
    .min(1, `${field} es requerido.`)
    .max(max, `${field} no puede exceder ${max} caracteres.`);

export const registerSchema = z
  .object({
    name: requiredText("El nombre", 80),
    email: z.string().trim().email("Ingresa un correo valido.").toLowerCase(),
    password: z.string().min(8, "La contrasena debe tener al menos 8 caracteres."),
    confirmPassword: z.string().min(1, "Confirma tu contrasena."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contrasenas no coinciden.",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Ingresa un correo valido.").toLowerCase(),
  password: z.string().min(1, "La contrasena es requerida."),
});

export const baggageSchema = z.object({
  code: requiredText("El codigo", 40),
  ownerName: requiredText("El nombre del pasajero", 100),
  flightNumber: requiredText("El numero de vuelo", 30),
  origin: requiredText("El origen", 80),
  destination: requiredText("El destino", 80),
  status: z.enum(baggageStatuses, {
    errorMap: () => ({ message: "Selecciona un estado valido." }),
  }),
  description: z
    .string()
    .trim()
    .max(500, "La descripcion no puede exceder 500 caracteres.")
    .optional()
    .transform((value) => value || undefined),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type BaggageInput = z.infer<typeof baggageSchema>;
export type BaggageStatusValue = (typeof baggageStatuses)[number];
