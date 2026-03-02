import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductsByCategory, products as allProducts } from "@/data/products";
import ProductFilterGrid from "@/components/ProductFilterGrid";
import styles from "./page.module.css";

export default async function CollectionPage({ params }: { params: Promise<{ category: string }> }) {
    const resolvedParams = await params;
    const category = resolvedParams.category;

    // Fetch products by category, or all products if 'all' is passed
    const products = category === 'all'
        ? allProducts
        : getProductsByCategory(category);

    if (products.length === 0) {
        notFound();
    }

    const title = category === 'all' ? 'All Products' : category.charAt(0).toUpperCase() + category.slice(1);

    return (
        <div className={styles.pageContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>{title} Collections</h1>
                <p className={styles.subtitle}>Explore our premium {title.toLowerCase()} selection.</p>
            </div>

            <ProductFilterGrid products={products} />
        </div>
    );
}
