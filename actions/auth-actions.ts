"use server";

import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations";
import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import type { ActionResult } from "@/types";

export async function registerUser(
  formData: FormData
): Promise<ActionResult<{ message: string }>> {
  try {
    const rawData = {
      name: formData.get("name"),
      email: formData.get("email"),
      password: formData.get("password"),
      confirmPassword: formData.get("confirmPassword"),
    };

    const parsed = registerSchema.safeParse(rawData);

    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.errors[0]?.message ?? "Dados inválidos",
      };
    }

    const { name, email, password } = parsed.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        success: false,
        error: "Este e-mail já está cadastrado",
      };
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    return {
      success: true,
      data: { message: "Conta criada com sucesso!" },
    };
  } catch {
    return {
      success: false,
      error: "Erro ao criar conta. Tente novamente.",
    };
  }
}

export async function loginUser(
  formData: FormData
): Promise<ActionResult<{ message: string }>> {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const callbackUrl = (formData.get("callbackUrl") as string) || "/dashboard";

    await signIn("credentials", {
      email,
      password,
      redirectTo: callbackUrl,
    });

    return {
      success: true,
      data: { message: "Login realizado com sucesso!" },
    };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return {
            success: false,
            error: "E-mail ou senha incorretos",
          };
        default:
          return {
            success: false,
            error: "Erro ao fazer login. Tente novamente.",
          };
      }
    }
    throw error;
  }
}

export async function logoutUser(): Promise<void> {
  await signOut({ redirectTo: "/login" });
}
