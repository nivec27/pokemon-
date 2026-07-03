import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { ArrowRight, Layers, Shield, Zap } from "lucide-react";

export default async function HomePage() {
  const session = await auth();

  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Entrar
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm">
                Cadastrar
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
          <Zap className="h-4 w-4" />
          Programação Web II — FAETERJ Barra Mansa
        </div>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Gerencie sua coleção de{" "}
          <span className="gradient-text">Cards Pokémon</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Sistema completo para cadastrar, editar, pesquisar e organizar seus
          cards Pokémon com autenticação segura e interface moderna.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link href="/register">
            <Button size="lg">
              Começar agora
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="secondary" size="lg">
              Já tenho conta
            </Button>
          </Link>
        </div>

        <div className="mt-20 grid w-full max-w-4xl gap-6 sm:grid-cols-3">
          <FeatureCard
            icon={<Layers className="h-6 w-6 text-primary" />}
            title="CRUD Completo"
            description="Cadastre, edite, exclua e visualize todos os seus cards."
          />
          <FeatureCard
            icon={<Shield className="h-6 w-6 text-primary" />}
            title="Autenticação Segura"
            description="Login protegido com bcrypt e sessões JWT via NextAuth."
          />
          <FeatureCard
            icon={<Zap className="h-6 w-6 text-primary" />}
            title="Design Moderno"
            description="Interface responsiva inspirada em apps profissionais."
          />
        </div>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Pokémon Card Manager — Vinícius Dias Peres de Oliveira
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass-panel p-6 text-left">
      <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold text-white">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
