import type { TextBannerContent } from "@/lib/types";

export function TextBanner({ id, heading, body }: TextBannerContent) {
  const headingId = `${id}-heading`;

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-lg bg-zinc-900 px-6 py-8 text-center text-white sm:px-10"
    >
      <h2 id={headingId} className="text-xl font-bold sm:text-2xl">
        {heading}
      </h2>
      {body && <p className="mt-2 text-zinc-300">{body}</p>}
    </section>
  );
}
