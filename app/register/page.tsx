import { Logo } from "@/components/layout/logo";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Cadastro",
};

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        <div className="mb-8 text-center">
          <div className="mb-6 flex justify-center">
            <Logo size="lg" />
          </div>
          <h1 className="text-2xl font-bold text-white">Criar conta</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Cadastre-se para começar a gerenciar seus cards
          </p>
        </div>

        <div className="glass-panel p-8">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
