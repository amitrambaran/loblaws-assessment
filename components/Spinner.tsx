interface SpinnerProps {
  label: string;
}

export function Spinner({ label }: SpinnerProps) {
  return (
    <div role="status" className="flex justify-center py-6">
      <span
        aria-hidden="true"
        className="size-8 animate-spin rounded-full border-4 border-zinc-200 border-t-zinc-900"
      />
      <span className="sr-only">{label}</span>
    </div>
  );
}
