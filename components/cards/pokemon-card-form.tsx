"use client";

import { createPokemonCard, updatePokemonCard } from "@/actions/pokemon-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { pokemonCardSchema, type PokemonCardFormValues } from "@/lib/validations";
import { POKEMON_TYPES, RARIDADE_OPTIONS } from "@/types";
import type { PokemonCardData } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

interface PokemonCardFormProps {
  card?: PokemonCardData;
  mode: "create" | "edit";
}

export function PokemonCardForm({ card, mode }: PokemonCardFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PokemonCardFormValues>({
    resolver: zodResolver(pokemonCardSchema),
    defaultValues: card
      ? {
          nome: card.nome,
          tipo: card.tipo as PokemonCardFormValues["tipo"],
          hp: card.hp,
          ataquePrincipal: card.ataquePrincipal,
          descricao: card.descricao,
          imagem: card.imagem,
          raridade: card.raridade as PokemonCardFormValues["raridade"],
        }
      : {
          nome: "",
          hp: 60,
          ataquePrincipal: "",
          descricao: "",
          imagem: "",
        },
  });

  function onSubmit(data: PokemonCardFormValues) {
    startTransition(async () => {
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value));
      });

      const result =
        mode === "create"
          ? await createPokemonCard(formData)
          : await updatePokemonCard(card!.id, formData);

      if (result.success) {
        toast.success(
          mode === "create"
            ? "Card cadastrado com sucesso!"
            : "Card atualizado com sucesso!"
        );
        router.push(`/cards/${result.data.id}`);
        router.refresh();
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Input
          label="Nome"
          placeholder="Ex: Charizard"
          error={errors.nome?.message}
          required
          {...register("nome")}
        />

        <Select
          label="Tipo"
          placeholder="Selecione o tipo"
          options={POKEMON_TYPES}
          error={errors.tipo?.message}
          required
          {...register("tipo")}
        />

        <Input
          label="HP"
          type="number"
          placeholder="Ex: 120"
          error={errors.hp?.message}
          required
          {...register("hp")}
        />

        <Input
          label="Ataque Principal"
          placeholder="Ex: Lança-chamas"
          error={errors.ataquePrincipal?.message}
          required
          {...register("ataquePrincipal")}
        />

        <Input
          label="URL da Imagem"
          type="url"
          placeholder="https://exemplo.com/imagem.png"
          error={errors.imagem?.message}
          hint="Insira a URL de uma imagem do card"
          required
          className="sm:col-span-2"
          {...register("imagem")}
        />

        <Select
          label="Raridade"
          placeholder="Selecione a raridade"
          options={RARIDADE_OPTIONS}
          error={errors.raridade?.message}
          required
          className="sm:col-span-2"
          {...register("raridade")}
        />

        <Textarea
          label="Descrição"
          placeholder="Descreva as habilidades e características do card..."
          error={errors.descricao?.message}
          required
          className="sm:col-span-2"
          {...register("descricao")}
        />
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:justify-between">
        <Link href={mode === "edit" && card ? `/cards/${card.id}` : "/dashboard"}>
          <Button type="button" variant="secondary" className="w-full sm:w-auto">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Button>
        </Link>
        <Button type="submit" isLoading={isPending} className="w-full sm:w-auto">
          <Save className="h-4 w-4" />
          {mode === "create" ? "Cadastrar Card" : "Salvar Alterações"}
        </Button>
      </div>
    </form>
  );
}
