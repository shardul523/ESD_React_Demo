
import React, { useEffect, useState } from 'react';
import { ProductList } from '../presentation/ProductList';
import { HTTPUtils } from '../../utils/httpUtils';
import type { Product } from '../../models/models';

export const ProductListContainer: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await HTTPUtils.get<Product[]>('/products');
                setProducts(data);
            } catch (error) {
                console.error('Failed to fetch products', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return <ProductList products={products} loading={loading} />;
};
