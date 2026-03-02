import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById } from "@/data/products";
import AddToCartContextButton from "./AddToCartContextButton";
import styles from "./page.module.css";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = await params;
    const product = getProductById(resolvedParams.id);

    if (!product) {
        notFound();
    }

    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>
                <Link href="/collections/all" className={styles.backButton}>
                    <ArrowLeft size={20} /> Back to Collections
                </Link>

                <div className={styles.productLayout}>
                    {/* Left Side: Product Imagery */}
                    <div className={styles.imageGallery}>
                        <div className={styles.mainImageContainer}>
                            <Image
                                src={product.imageUrl}
                                alt={product.name}
                                fill
                                priority
                                className={styles.mainImage}
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                        </div>
                    </div>

                    {/* Right Side: Product Details & Cart Action */}
                    <div className={styles.productDetails}>
                        <span className={styles.brand}>{product.brand}</span>
                        <h1 className={styles.title}>{product.name}</h1>
                        <p className={styles.price}>{product.price}</p>

                        <div className={styles.description}>
                            <p>
                                Experience premium craftsmanship with the {product.name}. Designed for
                                striking aesthetics and uncompromising comfort, these sneakers feature
                                advanced material technology bridging the gap between high-end streetwear
                                and daily wearability.
                            </p>
                        </div>

                        {/* Interactive Client Component for Cart logic */}
                        <AddToCartContextButton product={product} />

                        <div className={styles.policies}>
                            <div className={styles.policyItem}>
                                <strong>Free Delivery.</strong> On all orders over ₹10,000.
                            </div>
                            <div className={styles.policyItem}>
                                <strong>Easy Returns.</strong> 7-day hassle-free returns.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
