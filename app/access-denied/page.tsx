import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { ShieldX, Home } from "lucide-react";

export const metadata = {
  title: "Acesso Negado",
};

export default function AccessDeniedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo size="lg" />
      <div className="mt-12 space-y-4">
        <div className="mx-auto inline-flex rounded-2xl bg-error/10 p-4 text-error">
          <ShieldX className="h-12 w-12" />
        </div>
        <h1 className="text-2xl font-bold text-white">Acesso negado</h1>
        <p className="max-w-md text-muted-foreground">
          Você não possui permissão para acessar esta página. Faça login com uma
          conta autorizada para continuar.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/login">
          <Button>Fazer login</Button>
        </Link>
        <Link href="/">
          <Button variant="secondary">
            <Home className="h-4 w-4" />
            Página inicial
          </Button>
        </Link>
      </div>
    </div>
  );
}
