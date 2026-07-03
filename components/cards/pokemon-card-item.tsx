"use client";

import { deletePokemonCard } from "@/actions/pokemon-actions";
import { HpBadge, RarityBadge, TypeBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { truncateText } from "@/utils/pokemon";
import type { PokemonCardData } from "@/types";
import { Edit, Eye, Trash2, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

interface PokemonCardItemProps {
  card: PokemonCardData;
}

export function PokemonCardItem({ card }: PokemonCardItemProps) {
  const router = useRouter();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleDelete() {
    startTransition(async () => {
      const result = await deletePokemonCard(card.id);

      if (result.success) {
        toast.success(result.data.message);
        setShowDeleteDialog(false);
        router.refresh();
      } else {
        toast.error(result.error);
      }
    });
  }

  return (
    <>
      <article className="group glass-panel overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover">
        <div className="relative aspect-[4/3] overflow-hidden bg-surface-elevated">
          <Image
            src={card.imagem}
            alt={card.nome}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
          <div className="absolute right-3 top-3">
            <RarityBadge rarity={card.raridade} />
          </div>
        </div>

        <div className="space-y-4 p-5">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-semibold text-white transition-colors group-hover:text-primary">
                {card.nome}
              </h3>
              <HpBadge hp={card.hp} />
            </div>
            <div className="flex flex-wrap gap-2">
              <TypeBadge type={card.tipo} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 shrink-0 text-primary" />
            <span>{truncateText(card.ataquePrincipal, 40)}</span>
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {truncateText(card.descricao, 100)}
          </p>

          <div className="flex gap-2 pt-2">
            <Link href={`/cards/${card.id}`} className="flex-1">
              <Button variant="secondary" className="w-full" size="sm">
                <Eye className="h-4 w-4" />
                Ver
              </Button>
            </Link>
            <Link href={`/cards/${card.id}/edit`} className="flex-1">
              <Button variant="outline" className="w-full" size="sm">
                <Edit className="h-4 w-4" />
                Editar
              </Button>
            </Link>
            <Button
              variant="danger"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              aria-label={`Excluir ${card.nome}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </article>

      <AlertDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDelete}
        title="Excluir card"
        description={`Tem certeza que deseja excluir "${card.nome}"? Esta ação não pode ser desfeita.`}
        confirmText="Excluir"
        isLoading={isPending}
      />
    </>
  );
}
