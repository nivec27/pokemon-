import { notFound } from "next/navigation";
import { getPokemonCardById } from "@/actions/pokemon-actions";
import { HpBadge, RarityBadge, TypeBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, Edit, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CardDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CardDetailPageProps) {
  const { id } = await params;
  const card = await getPokemonCardById(id);

  return {
    title: card?.nome ?? "Card não encontrado",
  };
}

export default async function CardDetailPage({ params }: CardDetailPageProps) {
  const { id } = await params;
  const card = await getPokemonCardById(id);

  if (!card) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Voltar ao Dashboard
          </Button>
        </Link>
        <Link href={`/cards/${card.id}/edit`}>
          <Button size="sm">
            <Edit className="h-4 w-4" />
            Editar Card
          </Button>
        </Link>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="grid lg:grid-cols-2">
          <div className="relative aspect-square bg-surface-elevated lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={card.imagem}
              alt={card.nome}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col justify-center space-y-6 p-6 sm:p-8 lg:p-10">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <TypeBadge type={card.tipo} />
                <RarityBadge rarity={card.raridade} />
              </div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                {card.nome}
              </h1>
              <HpBadge hp={card.hp} />
            </div>

            <div className="space-y-2 rounded-xl border border-border bg-surface-elevated/50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <Zap className="h-4 w-4" />
                Ataque Principal
              </div>
              <p className="text-lg font-semibold text-white">
                {card.ataquePrincipal}
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-medium uppercase tracking-wider text-muted">
                Descrição
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                {card.descricao}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-muted">
              <Calendar className="h-4 w-4" />
              Cadastrado em {formatDate(card.createdAt)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
