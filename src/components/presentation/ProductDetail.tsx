
import React from 'react';
import { Link } from 'react-router';
import type { Product } from '../models/models';

interface ProductDetailProps {
    product: Product | null;
    loading: boolean;
    quantityInCart: number;
    onAddToCart: () => void;
    onUpdateQuantity: (quantity: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({
    product,
    loading,
    quantityInCart,
    onAddToCart,
    onUpdateQuantity
}) => {
    if (loading || !product) {
        return <div className="text-center mt-10">Loading product details...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/products" className="text-blue-500 hover:underline mb-4 inline-block">&larr; Back to Products</Link>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
                <div className="md:w-1/2 p-8 flex items-center justify-center bg-gray-50 dark:bg-gray-700">
                    <img src={product.image} alt={product.title} className="max-h-96 object-contain mix-blend-multiply dark:mix-blend-normal" />
                </div>
                <div className="md:w-1/2 p-8">
                    <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{product.title}</h1>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">{product.description}</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-6">${product.price.toFixed(2)}</p>
                    <div className="flex items-center space-x-4">
                        {quantityInCart === 0 ? (
                            <button
                                onClick={onAddToCart}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded"
                            >
                                Add to Cart
                            </button>
                        ) : (
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center border dark:border-gray-600 rounded">
                                    <button
                                        onClick={() => onUpdateQuantity(quantityInCart - 1)}
                                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white"
                                    >
                                        -
                                    </button>
                                    <span className="px-4 py-1 font-bold text-gray-800 dark:text-white">{quantityInCart}</span>
                                    <button
                                        onClick={() => onUpdateQuantity(quantityInCart + 1)}
                                        className="px-3 py-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-white"
                                    >
                                        +
                                    </button>
                                </div>
                                <Link
                                    to="/cart"
                                    className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-6 rounded"
                                >
                                    Go to Cart
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
