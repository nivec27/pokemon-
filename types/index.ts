export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
}

export interface PokemonCardData {
  id: string;
  nome: string;
  tipo: string;
  hp: number;
  ataquePrincipal: string;
  descricao: string;
  imagem: string;
  raridade: string;
  createdAt: Date;
  userId: string;
}

export type PokemonCardFormData = Omit<
  PokemonCardData,
  "id" | "createdAt" | "userId"
>;

export const POKEMON_TYPES = [
  "Normal",
  "Fogo",
  "Água",
  "Elétrico",
  "Planta",
  "Gelo",
  "Lutador",
  "Veneno",
  "Terra",
  "Voador",
  "Psíquico",
  "Inseto",
  "Pedra",
  "Fantasma",
  "Dragão",
  "Sombrio",
  "Metal",
  "Fada",
] as const;

export const RARIDADE_OPTIONS = [
  "Comum",
  "Incomum",
  "Rara",
  "Rara Holo",
  "Ultra Rara",
  "Rara Secreta",
  "Promocional",
] as const;

export const ITEMS_PER_PAGE = 9;
