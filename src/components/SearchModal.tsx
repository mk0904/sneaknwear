"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Search as SearchIcon } from "lucide-react";
import { products, Product } from "@/data/products";
import styles from "./SearchModal.module.css";

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<Product[]>([]);
    const inputRef = useRef<HTMLInputElement>(null);

    // Focus input when modal opens
    useEffect(() => {
        if (isOpen && inputRef.current) {
            setTimeout(() => inputRef.current?.focus(), 100);
            document.body.style.overflow = "hidden"; // Prevent background scrolling
        } else {
            document.body.style.overflow = "";
            setQuery("");
            setResults([]);
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Handle search logic
    useEffect(() => {
        if (query.trim().length > 1) {
            const lowerQuery = query.toLowerCase();
            const filtered = products.filter(p =>
                p.name.toLowerCase().includes(lowerQuery) ||
                p.brand.toLowerCase().includes(lowerQuery)
            ).slice(0, 6); // Limit to top 6 results
            setResults(filtered);
        } else {
            setResults([]);
        }
    }, [query]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <div className={styles.header}>
                    <div className={styles.searchBar}>
                        <SearchIcon size={24} className={styles.searchIcon} />
                        <input
                            ref={inputRef}
                            type="text"
                            placeholder="Search products, brands..."
                            className={styles.input}
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <button className={styles.closeBtn} onClick={onClose}>
                        <X size={28} strokeWidth={2} />
                    </button>
                </div>

                <div className={styles.resultsContainer}>
                    {query.length > 1 && results.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>No results found for "{query}".</p>
                            <span className={styles.suggestion}>Try searching for "Woven" or "High-Top"</span>
                        </div>
                    ) : (
                        <div className={styles.grid}>
                            {results.map(product => (
                                <Link
                                    href={`/products/${product.id}`}
                                    key={product.id}
                                    className={styles.resultCard}
                                    onClick={onClose}
                                >
                                    <div className={styles.imageWrapper}>
                                        <Image
                                            src={product.imageUrl}
                                            alt={product.name}
                                            fill
                                            className={styles.image}
                                        />
                                    </div>
                                    <div className={styles.info}>
                                        <span className={styles.brand}>{product.brand}</span>
                                        <h4 className={styles.name}>{product.name}</h4>
                                        <p className={styles.price}>{product.price}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
