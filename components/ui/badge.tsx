import { cn } from "@/lib/utils";
import { getRarityColor, getTypeColor } from "@/utils/pokemon";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-medium",
        className
      )}
    >
      {children}
    </span>
  );
}

export function TypeBadge({ type }: { type: string }) {
  return (
    <Badge className={cn("border", getTypeColor(type))}>{type}</Badge>
  );
}

export function RarityBadge({ rarity }: { rarity: string }) {
  return (
    <Badge className={cn("border", getRarityColor(rarity))}>{rarity}</Badge>
  );
}

export function HpBadge({ hp }: { hp: number }) {
  return (
    <Badge className="border border-error/30 bg-error/10 text-error">
      {hp} HP
    </Badge>
  );
}
