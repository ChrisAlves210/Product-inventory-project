import React from "react";

interface ProductCardProps {
  product: any;
  onAddToCart?: () => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const price =
    typeof product.price === "number" ? `$${product.price.toFixed(2)}` : "N/A";

  return (
    <article className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm bg-white dark:bg-gray-900 flex flex-col gap-2">
      <header className="flex items-baseline justify-between gap-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {product.name}
        </h3>
        <span className="text-xs px-2 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          {product.category}
        </span>
      </header>

      {product.description && (
        <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
          {product.description}
        </p>
      )}

      <dl className="mt-2 grid grid-cols-2 gap-2 text-xs text-gray-600 dark:text-gray-300">
        <div>
          <dt className="font-medium">Price</dt>
          <dd>{price}</dd>
        </div>
        {product.rating != null && (
          <div>
            <dt className="font-medium">Rating</dt>
            <dd>{product.rating}</dd>
          </div>
        )}
        {product.units != null && (
          <div>
            <dt className="font-medium">Units</dt>
            <dd>{product.units}</dd>
          </div>
        )}
      </dl>
      {onAddToCart && (
        <button
          type="button"
          onClick={onAddToCart}
          className="mt-3 inline-flex items-center justify-center rounded-md bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
        >
          Add to Cart
        </button>
      )}
    </article>
  );
}
