import { Loading } from "@/components/ui/loading";

export default function ProtectedLoading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Loading text="Carregando..." />
    </div>
  );
}
