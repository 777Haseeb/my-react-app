/*import React from 'react';

const ProductModal = ({ product, onClose, onAddToCart }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="bg-white dark:bg-zinc-900 text-black dark:text-white rounded-2xl shadow-xl p-6 w-[90%] max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-4 text-xl font-bold text-red-500"
        >
          ×
        </button>
        <img src={product.image} alt={product.title} className="w-full h-60 object-cover rounded-xl mb-4" />
        <h2 className="text-xl font-semibold mb-2">{product.title}</h2>
        <p className="text-sm mb-3">{product.description}</p>
        <p className="text-lg font-bold mb-4">${product.price}</p>
        <button
          onClick={() => {
            onAddToCart(product);
            onClose();
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg w-full"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductModal; */