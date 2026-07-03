const TYPE_COLORS: Record<string, string> = {
  Normal: "bg-gray-500/20 text-gray-300 border-gray-500/30",
  Fogo: "bg-orange-500/20 text-orange-300 border-orange-500/30",
  Água: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Elétrico: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Planta: "bg-green-500/20 text-green-300 border-green-500/30",
  Gelo: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
  Lutador: "bg-red-600/20 text-red-300 border-red-600/30",
  Veneno: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Terra: "bg-amber-700/20 text-amber-300 border-amber-700/30",
  Voador: "bg-indigo-400/20 text-indigo-300 border-indigo-400/30",
  Psíquico: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  Inseto: "bg-lime-500/20 text-lime-300 border-lime-500/30",
  Pedra: "bg-stone-500/20 text-stone-300 border-stone-500/30",
  Fantasma: "bg-violet-600/20 text-violet-300 border-violet-600/30",
  Dragão: "bg-indigo-600/20 text-indigo-300 border-indigo-600/30",
  Sombrio: "bg-slate-700/20 text-slate-300 border-slate-700/30",
  Metal: "bg-zinc-400/20 text-zinc-300 border-zinc-400/30",
  Fada: "bg-rose-400/20 text-rose-300 border-rose-400/30",
};

const RARITY_COLORS: Record<string, string> = {
  Comum: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  Incomum: "bg-green-500/20 text-green-300 border-green-500/30",
  Rara: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "Rara Holo": "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "Ultra Rara": "bg-amber-500/20 text-amber-300 border-amber-500/30",
  "Rara Secreta": "bg-primary/20 text-primary border-primary/30",
  Promocional: "bg-pink-500/20 text-pink-300 border-pink-500/30",
};

export function getTypeColor(type: string): string {
  return TYPE_COLORS[type] ?? "bg-surface-elevated text-muted-foreground border-border";
}

export function getRarityColor(rarity: string): string {
  return RARITY_COLORS[rarity] ?? "bg-surface-elevated text-muted-foreground border-border";
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}
