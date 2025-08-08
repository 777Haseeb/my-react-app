import React from 'react';
import { useParams } from 'react-router-dom';

const ProductDetailPage = ({ products, handleAddToCart }) => {
  const { productId } = useParams();
  const product = products.find((p) => p.id.toString() === productId);

  if (!product) {
    return <div className="p-4 text-center text-red-600">Product not found</div>;
  }

  return (
    <div className="flex flex-col md:flex-row items-start justify-center px-6 py-10 max-w-5xl mx-auto">
      <div className="w-full md:w-1/2">
        <img src={product.image} alt={product.title} className="w-full rounded-xl shadow-md" />
      </div>
      <div className="w-full md:w-1/2 mt-6 md:mt-0 md:pl-10">
        <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
        <p className="text-gray-700 mb-6">{product.description}</p>
        <div className="text-2xl font-semibold text-green-600 mb-6">${product.price}</div>
        <button
          onClick={() => handleAddToCart(product)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;