import Image from "next/image";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  product: Product;
  /** Load the image eagerly (use for above-the-fold cards). */
  eager?: boolean;
}

export function ProductCard({ product, eager = false }: ProductCardProps) {
  const { id, title, price, image, rating } = product;
  const titleId = `product-${id}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="flex h-full flex-col rounded-lg border border-zinc-200 bg-white p-4 shadow-sm"
    >
      <div className="relative mb-4 aspect-square w-full">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          loading={eager ? "eager" : "lazy"}
          className="object-contain"
        />
      </div>

      <h2 id={titleId} className="line-clamp-2 text-sm font-medium text-zinc-900">
        {title}
      </h2>

      <p className="mt-2 text-lg font-semibold text-zinc-900">
        {formatPrice(price)}
      </p>

      <p className="mt-1 text-sm text-zinc-600">
        <span aria-hidden="true">{rating.rate}/5</span>
        <span className="sr-only">Rated {rating.rate} out of 5</span>{" "}
        ({rating.count} reviews)
      </p>

      <div className="mt-auto pt-4">
        <button
          type="button"
          aria-label={`Add to cart: ${title}`}
          className="w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
