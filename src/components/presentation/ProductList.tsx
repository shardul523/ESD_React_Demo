
import React from 'react';
import { Link } from 'react-router';
import type { Product } from '../../models/models';
import { useAuth } from '../../context/AuthContext';

interface ProductListProps {
    products: Product[];
    loading: boolean;
}

export const ProductList: React.FC<ProductListProps> = ({ products, loading }) => {
    const { logout } = useAuth();

    if (loading) {
        return <div className="text-center mt-10">Loading products...</div>;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Products</h1>
                <div className="space-x-4">
                    <Link to="/cart" className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                        View Cart
                    </Link>
                    <button onClick={logout} className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded">
                        Logout
                    </button>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                        <div className="bg-white p-4">
                            <img src={product.image} alt={product.title} className="w-full h-48 object-contain" />
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-semibold truncate text-gray-900 dark:text-white" title={product.title}>{product.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300 mt-2">${product.price.toFixed(2)}</p>
                            <Link
                                to={`/products/${product.id}`}
                                className="mt-4 block text-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                            >
                                View Details
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
