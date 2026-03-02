"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./PromoBanner.module.css";

interface PromoBannerProps {
    title: string;
    imageUrl: string;
    linkHref?: string;
}

export default function PromoBanner({ title, imageUrl, linkHref = "/" }: PromoBannerProps) {
    const containerRef = useRef<HTMLElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!containerRef.current || !imgRef.current) return;

            const rect = containerRef.current.getBoundingClientRect();
            // Check if element is in viewport
            if (rect.top <= window.innerHeight && rect.bottom >= 0) {
                // Calculate how far into the section we have scrolled
                const scrolledAmount = window.innerHeight - rect.top;
                // Move the image slightly slower than the scroll speed for a parallax effect
                // Using a negative multiplier moves the image down as we scroll down
                const yPos = scrolledAmount * -0.15;

                imgRef.current.style.transform = `translateY(${yPos}px) scale(1.15)`;
            }
        };

        window.addEventListener("scroll", handleScroll);
        // Initial setup
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className={styles.section} ref={containerRef}>
            <div className={styles.banner}>
                <div className={styles.imageWrapper} ref={imgRef} style={{ transform: "scale(1.15)", transition: "transform 0.1s cubic-bezier(0.2, 0, 0, 1)" }}>
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className={styles.image}
                    />
                </div>
                <div className={styles.overlay}></div>

                <div className={styles.content}>
                    <h2 className={styles.title}>{title}</h2>
                    <Link href={linkHref} className={styles.exploreBtn}>
                        Explore
                    </Link>
                </div>
            </div>
        </section>
    );
}
