"use client";

import { logoutUser } from "@/actions/auth-actions";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui/button";
import { LogOut, Menu, X } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface NavbarProps {
  userName: string;
}

export function Navbar({ userName }: NavbarProps) {
  const [isPending, startTransition] = useTransition();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleLogout() {
    startTransition(async () => {
      try {
        await logoutUser();
        toast.success("Logout realizado com sucesso!");
      } catch {
        toast.error("Erro ao sair. Tente novamente.");
      }
    });
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-4 md:flex">
          <span className="text-sm text-muted-foreground">
            Olá,{" "}
            <span className="font-medium text-white">{userName}</span>
          </span>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleLogout}
            isLoading={isPending}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-border bg-surface px-4 py-4 md:hidden animate-slide-up">
          <p className="mb-4 text-sm text-muted-foreground">
            Olá, <span className="font-medium text-white">{userName}</span>
          </p>
          <Button
            variant="secondary"
            className="w-full"
            onClick={handleLogout}
            isLoading={isPending}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      )}
    </header>
  );
}
