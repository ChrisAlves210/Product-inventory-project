import React from "react";
import { useMemo, useReducer, useState } from "react";

import {
  products,
  uniqueCategories,
  totalProductCount,
  totalUnits as allUnits,
  totalInventoryValue as allInventoryValue,
} from "../data";
import { CategoryButton } from "../components/CategoryButton";
import { ProductCard } from "../components/ProductCard";
import { Cart } from "../components/Cart";
import { cartReducer, type CartItem } from "../cartReducer";

const ALL_CATEGORIES = "ALL";

export function Welcome() {
  const [shoppingCart, dispatch] = useReducer(cartReducer, [] as CartItem[]);
  const [selectedCategory, setSelectedCategory] = useState<string>(ALL_CATEGORIES);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === ALL_CATEGORIES) return products;
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  const { productCount, units, inventoryValue } = useMemo(() => {
    const productCount = filteredProducts.length;
    const units = filteredProducts.reduce((sum, product) => {
      const value = typeof product.units === "number" ? product.units : 0;
      return sum + value;
    }, 0);

    const inventoryValue = filteredProducts.reduce((sum, product) => {
      const price = typeof product.price === "number" ? product.price : 0;
      const units = typeof product.units === "number" ? product.units : 0;
      return sum + price * units;
    }, 0);

    return { productCount, units, inventoryValue };
  }, [filteredProducts]);

  const handleAddToCart = (product: { id: number; name: string; price: number }) => {
    const item: CartItem = {
      id: product.id,
      name: product.name,
      price: typeof product.price === "number" ? product.price : 0,
      qty: 1,
    };

    dispatch({ type: "add", item });
  };

  return (
    <main className="pt-16 pb-8 px-4 container mx-auto flex flex-col gap-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Product Inventory
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          Track products by category, price, rating, and units.
        </p>
      </header>

      <section className="flex flex-wrap items-center gap-2">
        <CategoryButton
          label="Show All"
          isActive={selectedCategory === ALL_CATEGORIES}
          onClick={() => setSelectedCategory(ALL_CATEGORIES)}
        />
        {uniqueCategories.map((category) => (
          <CategoryButton
            key={category}
            label={category}
            isActive={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          />
        ))}
      </section>

      <section className="grid gap-2 text-sm text-gray-700 dark:text-gray-200 md:grid-cols-3">
        <div>
          <span className="font-semibold">Total categories:</span> {uniqueCategories.length}
        </div>
        <div>
          <span className="font-semibold">Total products (all):</span> {totalProductCount}
        </div>
        <div>
          <span className="font-semibold">Total units (all):</span> {allUnits}
        </div>
        <div>
          <span className="font-semibold">Inventory value (all):</span> ${allInventoryValue.toFixed(2)}
        </div>
        <div>
          <span className="font-semibold">Products shown:</span> {productCount}
        </div>
        <div>
          <span className="font-semibold">Units shown:</span> {units}
        </div>
        <div className="md:col-span-3">
          <span className="font-semibold">Inventory value (shown):</span> ${
            inventoryValue.toFixed(2)
          }
        </div>
      </section>
      <Cart shoppingCart={shoppingCart} dispatch={dispatch} />

      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id ?? product.name}
            product={product}
            onAddToCart={() => handleAddToCart(product)}
          />
        ))}
      </section>
    </main>
  );
}
