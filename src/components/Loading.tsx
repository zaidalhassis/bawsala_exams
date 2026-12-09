import { Loader2 } from 'lucide-react';

type LoadingProps = {
  label?: string;
};

export default function Loading({ label = 'جارٍ التحميل...' }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-maroon">
      <Loader2 className="h-8 w-8 animate-spin" />
      <p className="text-sm font-bold text-muted">{label}</p>
    </div>
  );
}
