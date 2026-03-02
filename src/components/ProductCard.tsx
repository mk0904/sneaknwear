import Image from "next/image";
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
    return (
        <div className={styles.card}>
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
            <button className={styles.addToCartBtn}>Add to Cart</button>
        </div>
    );
}
