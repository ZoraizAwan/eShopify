import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="border p-4 rounded shadow">
      <img src={product.image} alt={product.name} className="h-40 w-full object-cover" />
      <h2 className="font-bold text-lg mt-2">{product.name}</h2>
      <p className="text-gray-700">{product.category}</p>
      <p className="text-green-600 font-semibold">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;