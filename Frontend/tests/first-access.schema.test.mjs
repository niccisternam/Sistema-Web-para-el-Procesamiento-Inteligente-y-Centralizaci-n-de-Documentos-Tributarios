import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

const newPasswordSchema = z
  .string()
  .min(8, "La contraseña debe tener al menos 8 caracteres.")
  .max(16, "La contraseña no puede superar los 16 caracteres.")
  .regex(/[a-z]/, "Debe incluir al menos una letra minúscula.")
  .regex(/[A-Z]/, "Debe incluir al menos una letra mayúscula.")
  .regex(/\d/, "Debe incluir al menos un número.")
  .regex(/[^A-Za-z0-9]/, "Debe incluir al menos un símbolo o carácter especial.");

const changeTemporaryPasswordFormSchema = z
  .object({
    nuevaPassword: newPasswordSchema,
    confirmarPassword: z.string().min(1, "Debe confirmar su nueva contraseña."),
  })
  .refine((data) => data.nuevaPassword === data.confirmarPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmarPassword"],
  });

test("newPasswordSchema: debe fallar si tiene menos de 8 o más de 16 caracteres", () => {
  assert.equal(newPasswordSchema.safeParse("Clave1!").success, false);
  assert.equal(
    newPasswordSchema.safeParse("Capstone2026!#ABC").success,
    false
  );
});

test("newPasswordSchema: debe aceptar los límites de 8 y 16 caracteres", () => {
  assert.equal(newPasswordSchema.safeParse("Clave1!A").success, true);
  assert.equal(newPasswordSchema.safeParse("Capstone2026!#AB").success, true);
});

test("newPasswordSchema: debe fallar si falta mayúscula, minúscula, número o símbolo", () => {
  // Sin mayúscula
  assert.equal(newPasswordSchema.safeParse("password1234!").success, false);
  // Sin minúscula
  assert.equal(newPasswordSchema.safeParse("PASSWORD1234!").success, false);
  // Sin número
  assert.equal(newPasswordSchema.safeParse("PasswordSinNum!").success, false);
  // Sin símbolo
  assert.equal(newPasswordSchema.safeParse("PasswordCon1234").success, false);
});

test("newPasswordSchema: acepta contraseña robusta de 8 a 16 caracteres", () => {
  const result = newPasswordSchema.safeParse("Capstone2026!#AB");
  assert.equal(result.success, true);
});

test("changeTemporaryPasswordFormSchema: falla si las contraseñas no coinciden", () => {
  const result = changeTemporaryPasswordFormSchema.safeParse({
    nuevaPassword: "Capstone2026!#AB",
    confirmarPassword: "Capstone2026!#AC",
  });
  assert.equal(result.success, false);
  if (!result.success) {
    assert.equal(result.error.issues[0].message, "Las contraseñas no coinciden.");
  }
});

test("changeTemporaryPasswordFormSchema: pasa con contraseñas coincidentes y robustas", () => {
  const result = changeTemporaryPasswordFormSchema.safeParse({
    nuevaPassword: "Capstone2026!#AB",
    confirmarPassword: "Capstone2026!#AB",
  });
  assert.equal(result.success, true);
});
