import React, { useMemo } from "react";
import type { CartItem, CartAction } from "../cartReducer";

interface CartProps {
  shoppingCart: CartItem[];
  dispatch: React.Dispatch<CartAction>;
}

export function Cart({ shoppingCart, dispatch }: CartProps) {
  const cartTotals = useMemo(() => {
    const itemCount = shoppingCart.length;
    const totalQty = shoppingCart.reduce((sum, item) => sum + item.qty, 0);
    const totalCost = shoppingCart.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    return { itemCount, totalQty, totalCost };
  }, [shoppingCart]);

  return (
    <section className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 space-y-3 bg-gray-50 dark:bg-gray-900/40">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Shopping Cart
        </h2>
        <button
          type="button"
          className="text-xs text-red-600 hover:underline disabled:text-gray-400"
          onClick={() => dispatch({ type: "clear" })}
          disabled={shoppingCart.length === 0}
        >
          Clear
        </button>
      </header>

      {shoppingCart.length === 0 ? (
        <p className="text-xs text-gray-600 dark:text-gray-300">
          Your cart is empty. Click "Add to Cart" on a product to begin.
        </p>
      ) : (
        <>
          <ul className="space-y-2 text-xs text-gray-800 dark:text-gray-100">
            {shoppingCart.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-700 pb-1 last:border-b-0 last:pb-0"
              >
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-[11px] text-gray-600 dark:text-gray-300">
                    ${item.price.toFixed(2)} each
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    className="px-2 py-1 text-xs border rounded-md"
                    onClick={() => dispatch({ type: "decrement", id: item.id })}
                  >
                    -
                  </button>
                  <span className="min-w-[2rem] text-center">{item.qty}</span>
                  <button
                    type="button"
                    className="px-2 py-1 text-xs border rounded-md"
                    onClick={() => dispatch({ type: "increment", id: item.id })}
                  >
                    +
                  </button>
                </div>
                <div className="w-20 text-right text-xs">
                  ${(item.price * item.qty).toFixed(2)}
                </div>
                <button
                  type="button"
                  className="ml-1 text-[11px] text-red-600 hover:underline"
                  onClick={() => dispatch({ type: "remove", id: item.id })}
                >
                  remove
                </button>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-gray-200 dark:border-gray-700 text-xs text-gray-800 dark:text-gray-100 flex flex-wrap gap-3 justify-between">
            <div>
              <span className="font-semibold">Items:</span> {cartTotals.itemCount}
            </div>
            <div>
              <span className="font-semibold">Total quantity:</span> {cartTotals.totalQty}
            </div>
            <div>
              <span className="font-semibold">Total cost:</span> ${
                cartTotals.totalCost.toFixed(2)
              }
            </div>
          </div>
        </>
      )}
    </section>
  );
}
