import { z } from "zod";

/**
 * Esquema de validación para la nueva contraseña tras recuperación:
 * - Entre 8 y 16 caracteres
 * - Al menos una letra minúscula
 * - Al menos una letra mayúscula
 * - Al menos un número
 * - Al menos un símbolo
 * - NO aplicar trim
 */
export const resetPasswordFieldsSchema = z
  .object({
    nuevaPassword: z
      .string()
      .min(8, "La contraseña debe tener al menos 8 caracteres.")
      .max(16, "La contraseña no puede superar los 16 caracteres.")
      .regex(/[a-z]/, "Debe incluir al menos una letra minúscula.")
      .regex(/[A-Z]/, "Debe incluir al menos una letra mayúscula.")
      .regex(/\d/, "Debe incluir al menos un número.")
      .regex(/[^A-Za-z0-9]/, "Debe incluir al menos un símbolo o carácter especial."),
    confirmarPassword: z.string().min(1, "Debe confirmar su nueva contraseña."),
  })
  .refine((data) => data.nuevaPassword === data.confirmarPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmarPassword"],
  });

export type ResetPasswordFieldsFormData = z.infer<typeof resetPasswordFieldsSchema>;

/**
 * Comprobación de requisitos individuales para la lista visual de condiciones
 */
export function checkResetPasswordRequirements(password: string, confirmPassword?: string) {
  const hasValidLength = password.length >= 8 && password.length <= 16;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const passwordsMatch = typeof confirmPassword === "string" && confirmPassword.length > 0 && password === confirmPassword;

  const isValid =
    hasValidLength &&
    hasLower &&
    hasUpper &&
    hasNumber &&
    hasSymbol &&
    (confirmPassword !== undefined ? passwordsMatch : true);

  return {
    hasValidLength,
    hasLower,
    hasUpper,
    hasNumber,
    hasSymbol,
    passwordsMatch,
    isValid,
  };
}
