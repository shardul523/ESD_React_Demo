
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { ProductDetail } from '../presentation/ProductDetail';
import { HTTPUtils } from '../../utils/httpUtils';
import type { Product } from '../../models/models';
import { useCart } from '../../context/CartContext';

export const ProductDetailContainer: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { items, addToCart, updateQuantity } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                const data = await HTTPUtils.get<Product>(`/products/${id}`);
                setProduct(data);
            } catch (error) {
                console.error('Failed to fetch product', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const cartItem = items.find(item => item.id === product?.id);
    const quantityInCart = cartItem ? cartItem.quantity : 0;

    const handleAddToCart = () => {
        if (product) {
            addToCart(product);
        }
    };

    const handleUpdateQuantity = (quantity: number) => {
        if (product) {
            updateQuantity(product.id, quantity);
        }
    };

    return (
        <ProductDetail
            product={product}
            loading={loading}
            quantityInCart={quantityInCart}
            onAddToCart={handleAddToCart}
            onUpdateQuantity={handleUpdateQuantity}
        />
    );
};
