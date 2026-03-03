"use client";
import { FilterableProductTable } from "@/components/think-like-react/FilterableProductTable";
import Link from "next/link";

const PRODUCTS = [
  { category: "Fruits", price: "1 €", stocked: true, name: "Pomme" },
  { category: "Fruits", price: "1 €", stocked: true, name: "Fruit du dragon" },
  {
    category: "Fruits",
    price: "2 €",
    stocked: false,
    name: "Fruit de la passion",
  },
  { category: "Légumes", price: "2 €", stocked: true, name: "Épinard" },
  { category: "Légumes", price: "4 €", stocked: false, name: "Citrouille" },
  { category: "Légumes", price: "1 €", stocked: true, name: "Petits pois" },
];

export default function ThinkLikeReact() {
  return (
    <div className="bg-gray-50 py-2 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-center text-blue-600 mb-4">
          🛒 Bienvenue dans notre catalogue interactif !
        </h1>
        <FilterableProductTable products={PRODUCTS} />
      </div>
    </div>
  );
}
