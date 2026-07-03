import { cn } from "@/lib/utils";
import { Inbox, Plus, Search } from "lucide-react";
import Link from "next/link";
import { Button } from "./button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  variant?: "default" | "search";
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function EmptyState({
  title = "Nenhum card encontrado",
  description = "Comece adicionando seu primeiro card Pokémon à coleção.",
  variant = "default",
  actionLabel = "Novo Card",
  actionHref = "/cards/new",
  className,
}: EmptyStateProps) {
  const Icon = variant === "search" ? Search : Inbox;

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface/50 px-6 py-16 text-center",
        className
      )}
    >
      <div className="mb-6 rounded-2xl bg-surface-elevated p-4">
        <Icon className="h-10 w-10 text-muted" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="mb-8 max-w-sm text-sm text-muted-foreground">
        {description}
      </p>
      {variant === "default" && actionHref && (
        <Link href={actionHref}>
          <Button>
            <Plus className="h-4 w-4" />
            {actionLabel}
          </Button>
        </Link>
      )}
    </div>
  );
}
