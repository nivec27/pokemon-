import { PokemonCardForm } from "@/components/cards/pokemon-card-form";

export const metadata = {
  title: "Novo Card",
};

export default function NewCardPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Cadastrar Card
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Preencha os dados do novo card Pokémon
        </p>
      </div>

      <div className="glass-panel p-6 sm:p-8">
        <PokemonCardForm mode="create" />
      </div>
    </div>
  );
}
