"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import styles from "./ProductFilterGrid.module.css";
import { SlidersHorizontal } from "lucide-react";

interface ProductFilterGridProps {
    products: Product[];
}

export default function ProductFilterGrid({ products }: ProductFilterGridProps) {
    // Extract unique brands from the provided products
    const availableBrands = useMemo(() => {
        const brands = new Set(products.map(p => p.brand));
        return Array.from(brands).sort();
    }, [products]);

    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<"featured" | "price_asc" | "price_desc">("featured");
    const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

    const toggleBrand = (brand: string) => {
        setSelectedBrands(prev =>
            prev.includes(brand)
                ? prev.filter(b => b !== brand)
                : [...prev, brand]
        );
    };

    const clearFilters = () => {
        setSelectedBrands([]);
        setSortBy("featured");
    };

    const parsePrice = (priceStr: string) => parseInt(priceStr.replace(/[^0-9]/g, ""), 10);

    const filteredAndSortedProducts = useMemo(() => {
        // Filter
        let result = products;
        if (selectedBrands.length > 0) {
            result = result.filter(p => selectedBrands.includes(p.brand));
        }

        // Sort
        if (sortBy === "price_asc") {
            result = [...result].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        } else if (sortBy === "price_desc") {
            result = [...result].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        }

        return result;
    }, [products, selectedBrands, sortBy]);

    return (
        <div className={styles.gridContainer}>
            {/* Mobile Filter Toggle */}
            <div className={styles.mobileControls}>
                <button
                    className={styles.mobileFilterBtn}
                    onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                >
                    <SlidersHorizontal size={20} />
                    {isMobileFilterOpen ? "Hide Filters" : "Show Filters"}
                </button>
                <div className={styles.sortWrapperMobile}>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className={styles.sortSelect}
                    >
                        <option value="featured">Featured</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Sidebar Filters */}
            <aside className={`${styles.sidebar} ${isMobileFilterOpen ? styles.sidebarOpen : ''}`}>
                <div className={styles.filterHeader}>
                    <h3 className={styles.filterTitle}>Filters</h3>
                    {selectedBrands.length > 0 && (
                        <button onClick={clearFilters} className={styles.clearBtn}>Clear All</button>
                    )}
                </div>

                <div className={styles.filterGroup}>
                    <h4 className={styles.groupTitle}>Sort By</h4>
                    <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className={styles.sortSelectDesktop}
                    >
                        <option value="featured">Featured</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                    </select>
                </div>

                <div className={styles.filterGroup}>
                    <h4 className={styles.groupTitle}>Brand</h4>
                    {availableBrands.map(brand => (
                        <label key={brand} className={styles.filterLabel}>
                            <div className={styles.checkboxWrapper}>
                                <input
                                    type="checkbox"
                                    checked={selectedBrands.includes(brand)}
                                    onChange={() => toggleBrand(brand)}
                                    className={styles.checkbox}
                                />
                                <span className={styles.customCheck}></span>
                            </div>
                            <span className={styles.labelText}>{brand}</span>
                        </label>
                    ))}
                </div>

                {isMobileFilterOpen && (
                    <button
                        className={styles.applyBtn}
                        onClick={() => setIsMobileFilterOpen(false)}
                    >
                        Apply Filters ({filteredAndSortedProducts.length})
                    </button>
                )}
            </aside>

            {/* Product Grid */}
            <div className={styles.mainContent}>
                <div className={styles.resultsHeader}>
                    <p className={styles.resultsCount}>
                        Showing {filteredAndSortedProducts.length} product{filteredAndSortedProducts.length !== 1 ? 's' : ''}
                    </p>
                </div>

                {filteredAndSortedProducts.length === 0 ? (
                    <div className={styles.noResults}>
                        <p>No products match your selected filters.</p>
                        <button onClick={clearFilters} className={styles.clearBtnLarge}>
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <div className={styles.productGrid}>
                        {filteredAndSortedProducts.map(product => (
                            <Link href={`/products/${product.id}`} key={product.id} className={styles.productCard}>
                                <div className={styles.imageContainer}>
                                    <Image
                                        src={product.imageUrl}
                                        alt={product.name}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className={styles.quickAdd}>View Details</div>
                                </div>
                                <div className={styles.info}>
                                    <span className={styles.brand}>{product.brand}</span>
                                    <h3 className={styles.name}>{product.name}</h3>
                                    <p className={styles.price}>{product.price}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
