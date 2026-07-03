"use client";

import { PokemonCardItem } from "@/components/cards/pokemon-card-item";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search";
import { Button } from "@/components/ui/button";
import type { PaginatedResult, PokemonCardData } from "@/types";
import { Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

interface DashboardContentProps {
  data: PaginatedResult<PokemonCardData>;
  stats?: {
    totalCards: number;
    rareCards: number;
    averageHp: number;
  };
  initialQuery: string;
  title?: string;
  subtitle?: string;
  showStats?: boolean;
  basePath?: string;
}

export function DashboardContent({
  data,
  stats,
  initialQuery,
  title = "Dashboard",
  subtitle = "Gerencie sua coleção de cards Pokémon",
  showStats = true,
  basePath = "/dashboard",
}: DashboardContentProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const updateSearch = useCallback(
    (updates: Record<string, string | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      router.push(`${basePath}?${params.toString()}`);
    },
    [router, searchParams, basePath]
  );

  function handleSearch(query: string) {
    updateSearch({ query, page: "1" });
  }

  function handlePageChange(page: number) {
    updateSearch({ page: String(page) });
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Link href="/cards/new">
          <Button className="w-full sm:w-auto">
            <Plus className="h-4 w-4" />
            Novo Card
          </Button>
        </Link>
      </div>

      {showStats && stats && (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Total de Cards"
            value={stats.totalCards}
            icon={<Sparkles className="h-5 w-5 text-primary" />}
          />
          <StatCard
            label="Cards Raros"
            value={stats.rareCards}
            icon={<Sparkles className="h-5 w-5 text-accent-purple" />}
          />
          <StatCard
            label="HP Médio"
            value={stats.averageHp}
            icon={<Sparkles className="h-5 w-5 text-accent-blue" />}
          />
        </div>
      )}

      <SearchInput
        defaultValue={initialQuery}
        onSearch={handleSearch}
        placeholder="Pesquisar por nome, tipo, raridade ou ataque..."
      />

      {data.items.length === 0 ? (
        <EmptyState
          variant={initialQuery ? "search" : "default"}
          title={
            initialQuery
              ? "Nenhum resultado encontrado"
              : "Sua coleção está vazia"
          }
          description={
            initialQuery
              ? `Não encontramos cards para "${initialQuery}". Tente outra pesquisa.`
              : "Comece adicionando seu primeiro card Pokémon à coleção."
          }
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {data.items.map((card) => (
              <PokemonCardItem key={card.id} card={card} />
            ))}
          </div>

          <Pagination
            currentPage={data.page}
            totalPages={data.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="glass-panel p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        {icon}
      </div>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </div>
  );
}
