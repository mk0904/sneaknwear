"use client";

import { useRef, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";
import styles from "./ProductCarousel.module.css";

interface Product {
    id: string;
    brand: string;
    name: string;
    price: string;
    imageUrl: string;
}

interface ProductCarouselProps {
    title: string;
    products: Product[];
}

export default function ProductCarousel({ title, products }: ProductCarouselProps) {
    const trackRef = useRef<HTMLDivElement>(null);

    // Triple the products array to create a left, middle, and right runway
    const infiniteProducts = [...products, ...products, ...products];

    // Center the scroll position on mount so users can immediately scroll left or right
    useEffect(() => {
        if (trackRef.current) {
            // setTimeout ensures the DOM is fully painted with the massive array before we read scrollWidth
            setTimeout(() => {
                if (trackRef.current) {
                    const scrollWidth = trackRef.current.scrollWidth;
                    // Jump exactly to the start of the middle third
                    trackRef.current.style.scrollBehavior = 'auto';
                    trackRef.current.scrollLeft = scrollWidth / 3;
                    trackRef.current.style.scrollBehavior = 'smooth';
                }
            }, 100);
        }
    }, [products]);

    // Perform invisible jump teleportation to make scroll infinite
    const handleScroll = () => {
        if (!trackRef.current) return;

        const { scrollLeft, scrollWidth, clientWidth } = trackRef.current;
        const oneThird = scrollWidth / 3;

        // If we reach the start of the first third, teleport forward to the middle set
        if (scrollLeft <= 5) {
            trackRef.current.style.scrollBehavior = 'auto';
            trackRef.current.scrollLeft += oneThird;
            trackRef.current.style.scrollBehavior = 'smooth';
        }
        // If we reach the end of the last third, teleport backward to the middle set
        else if (scrollLeft >= (scrollWidth - clientWidth - 5)) {
            trackRef.current.style.scrollBehavior = 'auto';
            trackRef.current.scrollLeft -= oneThird;
            trackRef.current.style.scrollBehavior = 'smooth';
        }
    };

    const scroll = (direction: "left" | "right") => {
        if (trackRef.current) {
            const scrollAmount = 350; // card width + gap
            trackRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth",
            });
        }
    };

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                <div className={styles.controls}>
                    <button className={styles.controlBtn} onClick={() => scroll("left")} aria-label="Scroll left">
                        <ChevronLeft size={20} />
                    </button>
                    <button className={styles.controlBtn} onClick={() => scroll("right")} aria-label="Scroll right">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className={styles.carouselContainer}>
                <div
                    className={styles.track}
                    ref={trackRef}
                    onScroll={handleScroll}
                >
                    {infiniteProducts.map((product, index) => (
                        <div key={`${product.id}-${index}`} className={styles.slide}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
