import { Suspense } from "react";
import { getPokemonCards } from "@/actions/pokemon-actions";
import { DashboardContent } from "@/components/dashboard/dashboard-content";
import { Loading } from "@/components/ui/loading";

export const metadata = {
  title: "Meus Cards",
};

interface CardsPageProps {
  searchParams: Promise<{ query?: string; page?: string }>;
}

export default async function CardsPage({ searchParams }: CardsPageProps) {
  const params = await searchParams;
  const query = params.query ?? "";
  const data = await getPokemonCards(params);

  return (
    <Suspense fallback={<Loading text="Carregando cards..." />}>
      <DashboardContent
        data={data}
        initialQuery={query}
        title="Meus Cards"
        subtitle="Visualize e gerencie todos os seus cards cadastrados"
        showStats={false}
        basePath="/cards"
      />
    </Suspense>
  );
}
