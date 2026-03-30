// data.js
// This module imports raw product data from data.json and provides
// various derived datasets using map, filter, and reduce.

// IMPORTANT: Place your data.json file next to this file in the
// app/ directory, and ensure it exports an array of product objects.
// Each product is expected to look roughly like this:
// {
//   "id": 1,
//   "name": "Example Product",
//   "category": "Movies",
//   "price": 19.99,
//   "rating": 4.5,
//   "description": "...",
//   "units": 10
// }

import rawData from "./data.json";

// Normalize raw data (you could transform or validate here if needed)
export const products = Array.isArray(rawData) ? rawData : [];

// 1.1 Using map to extract categories
export const categories = products.map((product) => product.category);

// 1.2 Filtering unique categories (using Set)
export const uniqueCategories = Array.from(new Set(categories));

// 1.3 Counting products per category with reduce
export const countByCategory = products.reduce((acc, product) => {
  const category = product.category || "Unknown";
  acc[category] = (acc[category] || 0) + 1;
  return acc;
}, {});

// 1.4 Create a list of objects with name and count
export const categoryCounts = uniqueCategories.map((name) => ({
  name,
  count: countByCategory[name] || 0,
}));

// Stretch Challenge 1: Use map to create a price list
// Array of strings like "Product Name - $XX.XX"
export const priceList = products.map((product) => {
  const price = typeof product.price === "number" ? product.price : 0;
  const formattedPrice = `$${price.toFixed(2)}`;
  return `${product.name} - ${formattedPrice}`;
});

// Stretch Challenge 2: Use filter to find expensive products (> $50)
export const expensiveProducts = products.filter(
  (product) => typeof product.price === "number" && product.price > 50
);

// Stretch Challenge 3: Use reduce to calculate total inventory value
// (price * units for each product, then summed)
export const totalInventoryValue = products.reduce((total, product) => {
  const price = typeof product.price === "number" ? product.price : 0;
  const units = typeof product.units === "number" ? product.units : 0;
  return total + price * units;
}, 0);

// Stretch Challenge 4: Find the total price of products in each category
export const totalPricePerCategory = products.reduce((acc, product) => {
  const category = product.category || "Unknown";
  const price = typeof product.price === "number" ? product.price : 0;
  acc[category] = (acc[category] || 0) + price;
  return acc;
}, {});

// Additional aggregates useful for the React UI
export const totalProductCount = products.length;

export const totalUnits = products.reduce((sum, product) => {
  const units = typeof product.units === "number" ? product.units : 0;
  return sum + units;
}, 0);

// Default export: raw products for convenience
export default products;
