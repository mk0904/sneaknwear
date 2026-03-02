import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import styles from "./CategoryGrid.module.css";

const categories = [
    {
        name: "Running",
        href: "/collections/running",
        imageUrl: "/cat-running.png",
    },
    {
        name: "Basketball",
        href: "/collections/basketball",
        imageUrl: "/cat-basketball.png",
    },
    {
        name: "Classics",
        href: "/collections/classics",
        imageUrl: "/cat-classics.png",
    },
];

export default function CategoryGrid() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <h2 className={styles.title}>Shop By Category</h2>
                <div className={styles.grid}>
                    {categories.map((category) => (
                        <Link key={category.name} href={category.href} className={styles.categoryCard}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src={category.imageUrl}
                                    alt={category.name}
                                    fill
                                    className={styles.image}
                                />
                            </div>
                            <div className={styles.overlay}></div>
                            <div className={styles.content}>
                                <h3 className={styles.categoryName}>{category.name}</h3>
                                <span className={styles.shopLink}>
                                    Shop Now <ArrowRight size={16} className={styles.arrow} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
