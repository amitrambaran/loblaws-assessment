"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { StatusMessage } from "@/components/StatusMessage";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <StatusMessage
        role="alert"
        title="Something went wrong"
        description="We couldn't load products right now. Please try again."
        action={
          <button
            type="button"
            onClick={retry}
            className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            Try again
          </button>
        }
      />
    </main>
  );
}
