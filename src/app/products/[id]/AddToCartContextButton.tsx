"use client";

import { useState } from "react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

export default function AddToCartContextButton({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [selectedSize, setSelectedSize] = useState<string | null>(null);
    const [error, setError] = useState(false);

    const sizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

    const handleAddToCart = () => {
        if (!selectedSize) {
            setError(true);
            return;
        }
        setError(false);
        addToCart(product, selectedSize);
    };

    return (
        <div className={styles.actionsContainer}>
            <div className={styles.sizeSelector}>
                <div className={styles.sizeHeader}>
                    <span>Select Size</span>
                    <span style={{ color: "var(--text-secondary)", fontWeight: "normal" }}>Size Guide</span>
                </div>

                <div className={styles.sizeGrid}>
                    {sizes.map((size) => (
                        <button
                            key={size}
                            className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnSelected : ''}`}
                            onClick={() => {
                                setSelectedSize(size);
                                setError(false);
                            }}
                        >
                            {size}
                        </button>
                    ))}
                </div>
                {error && <p style={{ color: "red", marginTop: "0.5rem", fontSize: "0.875rem" }}>Please select a size before adding to cart.</p>}
            </div>

            <button
                className={styles.addToCartBtn}
                onClick={handleAddToCart}
            >
                Add to Cart
            </button>
        </div>
    );
}
