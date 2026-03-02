"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import styles from "./ProductCard.module.css";

interface Product {
    id: string;
    brand: string;
    name: string;
    price: string;
    imageUrl: string;
}

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart, setIsCartOpen } = useCart();

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigating to the PDP when clicking Add to Cart
        addToCart(product, "UK 9"); // Default mock size for quick adds
        setIsCartOpen(true); // Open sidebar to provide feedback that item was added
    };

    return (
        <div className={styles.card}>
            <Link href={`/products/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className={styles.imageWrapper}>
                    <Image
                        src={product.imageUrl}
                        alt={product.name}
                        fill
                        className={styles.image}
                    />
                </div>
                <div className={styles.details}>
                    <span className={styles.brand}>{product.brand}</span>
                    <h3 className={styles.name}>{product.name}</h3>
                    <span className={styles.price}>{product.price}</span>
                </div>
            </Link>
            <button className={styles.addToCartBtn} onClick={handleAddToCart}>Add to Cart</button>
        </div>
    );
}
