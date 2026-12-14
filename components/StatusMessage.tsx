import type { ReactNode } from "react";

interface StatusMessageProps {
  title: string;
  description?: string;
  /** Optional action, e.g. a retry or "clear filters" button. */
  action?: ReactNode;
  /** Use "alert" for errors so screen readers announce them immediately. */
  role?: "status" | "alert";
}

/** Centered message used for the page's empty and error states. */
export function StatusMessage({
  title,
  description,
  action,
  role = "status",
}: StatusMessageProps) {
  return (
    <div
      role={role}
      className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-zinc-300 px-6 py-16 text-center"
    >
      <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
      {description && <p className="max-w-md text-zinc-600">{description}</p>}
      {action}
    </div>
  );
}
