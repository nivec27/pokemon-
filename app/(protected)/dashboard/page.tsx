import { Suspense } from "react";
import {
  getDashboardStats,
  getPokemonCards,
} from "@/actions/pokemon-actions";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { Loading } from "@/components/ui/loading";

export const metadata = {
  title: "Dashboard",
};

interface DashboardPageProps {
  searchParams: Promise<{ query?: string; page?: string }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const query = params.query ?? "";

  const [data, stats] = await Promise.all([
    getPokemonCards(params),
    getDashboardStats(),
  ]);

  return (
    <Suspense fallback={<Loading text="Carregando dashboard..." />}>
      <DashboardContent data={data} stats={stats} initialQuery={query} />
    </Suspense>
  );
}
