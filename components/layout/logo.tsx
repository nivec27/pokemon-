import Link from "next/link";
import { Sparkles } from "lucide-react";

interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Logo({ showText = true, size = "md" }: LogoProps) {
  const sizes = {
    sm: { icon: "h-7 w-7", text: "text-base" },
    md: { icon: "h-9 w-9", text: "text-lg" },
    lg: { icon: "h-11 w-11", text: "text-xl" },
  };

  return (
    <Link href="/dashboard" className="group flex items-center gap-3">
      <div className="relative flex items-center justify-center rounded-xl bg-primary/10 p-2 transition-all group-hover:bg-primary/20 group-hover:shadow-glow">
        <Sparkles
          className={`${sizes[size].icon} text-primary`}
          aria-hidden="true"
        />
      </div>
      {showText && (
        <div className="flex flex-col">
          <span
            className={`${sizes[size].text} font-bold leading-tight text-white`}
          >
            Pokémon
          </span>
          <span className="text-xs text-muted-foreground">Card Manager</span>
        </div>
      )}
    </Link>
  );
}
