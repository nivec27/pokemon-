import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <Logo size="lg" />
      <div className="mt-12 space-y-4">
        <p className="text-6xl font-bold gradient-text">404</p>
        <h1 className="text-2xl font-bold text-white">Página não encontrada</h1>
        <p className="max-w-md text-muted-foreground">
          A página que você está procurando não existe ou foi movida para outro
          endereço.
        </p>
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/dashboard">
          <Button>
            <Home className="h-4 w-4" />
            Ir para Dashboard
          </Button>
        </Link>
        <Link href="/">
          <Button variant="secondary">
            <Search className="h-4 w-4" />
            Página inicial
          </Button>
        </Link>
      </div>
    </div>
  );
}
