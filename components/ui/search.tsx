import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

interface SearchInputProps {
  defaultValue?: string;
  placeholder?: string;
  className?: string;
  onSearch?: (query: string) => void;
}

export function SearchInput({
  defaultValue = "",
  placeholder = "Pesquisar cards...",
  className,
  onSearch,
}: SearchInputProps) {
  const [query, setQuery] = useState(defaultValue);

  useEffect(() => {
    setQuery(defaultValue);
  }, [defaultValue]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSearch?.(query.trim());
  }

  function handleClear() {
    setQuery("");
    onSearch?.("");
  }

  return (
    <form onSubmit={handleSubmit} className={cn("relative", className)}>
      <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="input-field pl-11 pr-10"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-muted transition-colors hover:bg-surface-elevated hover:text-white"
          aria-label="Limpar pesquisa"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  );
}
