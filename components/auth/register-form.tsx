"use client";

import { registerUser } from "@/actions/auth-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerSchema, type RegisterFormData } from "@/lib/validations";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function RegisterForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  function onSubmit(data: RegisterFormData) {
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("confirmPassword", data.confirmPassword);

      const result = await registerUser(formData);

      if (result.success) {
        toast.success(result.data.message);
        router.push("/login");
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <Input
        label="Nome completo"
        type="text"
        placeholder="Seu nome"
        autoComplete="name"
        error={errors.name?.message}
        required
        {...register("name")}
      />

      <Input
        label="E-mail"
        type="email"
        placeholder="seu@email.com"
        autoComplete="email"
        error={errors.email?.message}
        required
        {...register("email")}
      />

      <Input
        label="Senha"
        type="password"
        placeholder="Mínimo 6 caracteres"
        autoComplete="new-password"
        error={errors.password?.message}
        required
        {...register("password")}
      />

      <Input
        label="Confirmar senha"
        type="password"
        placeholder="Repita a senha"
        autoComplete="new-password"
        error={errors.confirmPassword?.message}
        required
        {...register("confirmPassword")}
      />

      <Button type="submit" className="w-full" isLoading={isPending}>
        <UserPlus className="h-4 w-4" />
        Criar conta
      </Button>

      <p className="text-center text-sm text-muted-foreground">
        Já possui uma conta?{" "}
        <Link
          href="/login"
          className="font-medium text-primary hover:text-primary-hover"
        >
          Faça login
        </Link>
      </p>
    </form>
  );
}
