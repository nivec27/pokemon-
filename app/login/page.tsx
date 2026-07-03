import { Suspense } from "react";
import { Logo } from "@/components/layout/logo";
import { LoginForm } from "@/components/auth/login-form";
import { Loading } from "@/components/ui/loading";

export const metadata = {
  title: "Login",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        <div className="mb-8 text-center">
          <div className="mb-6 flex justify-center">
            <Logo size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-white">Bem-vindo de volta</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Entre na sua conta para gerenciar seus cards
          </p>
        </div>

        <div className="glass-panel p-8">
          <Suspense fallback={<Loading text="Carregando formulário..." />}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
