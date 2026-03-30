import React from "react";

interface CategoryButtonProps {
  label: string;
  isActive?: boolean;
  onClick: () => void;
}

export function CategoryButton({ label, isActive, onClick }: CategoryButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "px-4 py-2 rounded-full text-sm font-medium border transition-colors",
        "border-gray-300 text-gray-800 bg-white hover:bg-gray-100",
        "dark:border-gray-600 dark:text-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700",
        isActive
          ? "bg-blue-600 text-white border-blue-600 dark:bg-blue-500 dark:border-blue-500"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </button>
  );
}
