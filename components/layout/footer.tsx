import { Logo } from "@/components/layout/logo";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface/50">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <Logo size="sm" />
        <p className="text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Pokémon Card Manager — Projeto acadêmico
          FAETERJ Barra Mansa
        </p>
        <p className="text-xs text-muted">
          Programação Web II
        </p>
      </div>
    </footer>
  );
}
