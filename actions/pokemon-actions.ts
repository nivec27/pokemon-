"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { pokemonCardSchema, searchSchema } from "@/lib/validations";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionResult, PaginatedResult, PokemonCardData } from "@/types";
import { ITEMS_PER_PAGE } from "@/types";

async function getAuthenticatedUserId(): Promise<string | null> {
  const session = await auth();
  return session?.user?.id ?? null;
}

export async function getPokemonCards(
  searchParams: { query?: string; page?: string } = {}
): Promise<PaginatedResult<PokemonCardData>> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return {
      items: [],
      total: 0,
      page: 1,
      pageSize: ITEMS_PER_PAGE,
      totalPages: 0,
    };
  }

  const parsed = searchSchema.safeParse({
    query: searchParams.query ?? "",
    page: searchParams.page ?? "1",
  });

  const query = parsed.success ? parsed.data.query : "";
  const page = parsed.success ? parsed.data.page : 1;

  const where = {
    userId,
    ...(query
      ? {
          OR: [
            { nome: { contains: query, mode: "insensitive" as const } },
            { tipo: { contains: query, mode: "insensitive" as const } },
            { raridade: { contains: query, mode: "insensitive" as const } },
            { ataquePrincipal: { contains: query, mode: "insensitive" as const } },
          ],
        }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.pokemonCard.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * ITEMS_PER_PAGE,
      take: ITEMS_PER_PAGE,
    }),
    prisma.pokemonCard.count({ where }),
  ]);

  return {
    items,
    total,
    page,
    pageSize: ITEMS_PER_PAGE,
    totalPages: Math.ceil(total / ITEMS_PER_PAGE) || 1,
  };
}

export async function getPokemonCardById(
  id: string
): Promise<PokemonCardData | null> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return null;
  }

  const card = await prisma.pokemonCard.findFirst({
    where: { id, userId },
  });

  return card;
}

export async function createPokemonCard(
  formData: FormData
): Promise<ActionResult<PokemonCardData>> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return { success: false, error: "Acesso negado. Faça login novamente." };
  }

  const rawData = {
    nome: formData.get("nome"),
    tipo: formData.get("tipo"),
    hp: formData.get("hp"),
    ataquePrincipal: formData.get("ataquePrincipal"),
    descricao: formData.get("descricao"),
    imagem: formData.get("imagem"),
    raridade: formData.get("raridade"),
  };

  const parsed = pokemonCardSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados inválidos",
    };
  }

  try {
    const card = await prisma.pokemonCard.create({
      data: {
        ...parsed.data,
        userId,
      },
    });

    revalidatePath("/dashboard");
    revalidatePath("/cards");

    return { success: true, data: card };
  } catch {
    return {
      success: false,
      error: "Erro ao cadastrar card. Tente novamente.",
    };
  }
}

export async function updatePokemonCard(
  id: string,
  formData: FormData
): Promise<ActionResult<PokemonCardData>> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return { success: false, error: "Acesso negado. Faça login novamente." };
  }

  const existingCard = await prisma.pokemonCard.findFirst({
    where: { id, userId },
  });

  if (!existingCard) {
    return { success: false, error: "Card não encontrado." };
  }

  const rawData = {
    nome: formData.get("nome"),
    tipo: formData.get("tipo"),
    hp: formData.get("hp"),
    ataquePrincipal: formData.get("ataquePrincipal"),
    descricao: formData.get("descricao"),
    imagem: formData.get("imagem"),
    raridade: formData.get("raridade"),
  };

  const parsed = pokemonCardSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.errors[0]?.message ?? "Dados inválidos",
    };
  }

  try {
    const card = await prisma.pokemonCard.update({
      where: { id },
      data: parsed.data,
    });

    revalidatePath("/dashboard");
    revalidatePath("/cards");
    revalidatePath(`/cards/${id}`);

    return { success: true, data: card };
  } catch {
    return {
      success: false,
      error: "Erro ao atualizar card. Tente novamente.",
    };
  }
}

export async function deletePokemonCard(
  id: string
): Promise<ActionResult<{ message: string }>> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return { success: false, error: "Acesso negado. Faça login novamente." };
  }

  const existingCard = await prisma.pokemonCard.findFirst({
    where: { id, userId },
  });

  if (!existingCard) {
    return { success: false, error: "Card não encontrado." };
  }

  try {
    await prisma.pokemonCard.delete({
      where: { id },
    });

    revalidatePath("/dashboard");
    revalidatePath("/cards");

    return {
      success: true,
      data: { message: "Card excluído com sucesso!" },
    };
  } catch {
    return {
      success: false,
      error: "Erro ao excluir card. Tente novamente.",
    };
  }
}

export async function getDashboardStats(): Promise<{
  totalCards: number;
  rareCards: number;
  averageHp: number;
}> {
  const userId = await getAuthenticatedUserId();

  if (!userId) {
    return { totalCards: 0, rareCards: 0, averageHp: 0 };
  }

  const [totalCards, rareCards, hpAggregate] = await Promise.all([
    prisma.pokemonCard.count({ where: { userId } }),
    prisma.pokemonCard.count({
      where: {
        userId,
        raridade: {
          in: ["Rara", "Rara Holo", "Ultra Rara", "Rara Secreta"],
        },
      },
    }),
    prisma.pokemonCard.aggregate({
      where: { userId },
      _avg: { hp: true },
    }),
  ]);

  return {
    totalCards,
    rareCards,
    averageHp: Math.round(hpAggregate._avg.hp ?? 0),
  };
}

export async function redirectToDashboard(): Promise<void> {
  redirect("/dashboard");
}

export async function redirectToCard(id: string): Promise<void> {
  redirect(`/cards/${id}`);
}
