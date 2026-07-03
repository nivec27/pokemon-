import { notFound } from "next/navigation";
import { getPokemonCardById } from "@/actions/pokemon-actions";
import { PokemonCardForm } from "@/components/cards/pokemon-card-form";

interface EditCardPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditCardPageProps) {
  const { id } = await params;
  const card = await getPokemonCardById(id);

  return {
    title: card ? `Editar ${card.nome}` : "Card não encontrado",
  };
}

export default async function EditCardPage({ params }: EditCardPageProps) {
  const { id } = await params;
  const card = await getPokemonCardById(id);

  if (!card) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Editar Card
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Atualize os dados de {card.nome}
        </p>
      </div>

      <div className="glass-panel p-6 sm:p-8">
        <PokemonCardForm card={card} mode="edit" />
      </div>
    </div>
  );
}
