"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ScrollVideo.module.css";

interface ScrollVideoProps {
    imageUrl: string;
    title: string;
    subtitle: string;
}

export default function ScrollVideo({ imageUrl, title, subtitle }: ScrollVideoProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (!sectionRef.current || !imgRef.current) return;

            const rect = sectionRef.current.getBoundingClientRect();
            const viewportHeight = window.innerHeight;

            // Check if element is in viewport
            if (rect.top <= viewportHeight && rect.bottom >= 0) {
                // Calculate progress through viewport (0 to 1)
                const totalScrollDistance = viewportHeight + rect.height;
                const scrolledDistance = viewportHeight - rect.top;
                let progress = scrolledDistance / totalScrollDistance;
                progress = Math.max(0, Math.min(1, progress));

                // Apply parallax translation and scale
                // Start slightly zoomed out and move down, end zoomed in and moved up
                const yOffset = (progress - 0.5) * 150; // pixels to move
                const scale = 1 + (progress * 0.15); // zoom from 1 to 1.15

                requestAnimationFrame(() => {
                    if (imgRef.current) {
                        imgRef.current.style.transform = `translateY(${yOffset}px) scale(${scale})`;
                    }
                });
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll(); // Initial position

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section className={styles.section} ref={sectionRef}>
            <div className={styles.stickyContainer}>
                <div
                    ref={imgRef}
                    className={styles.imageWrapper}
                    style={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        willChange: 'transform',
                        transition: 'transform 0.1s cubic-bezier(0.2, 0, 0, 1)'
                    }}
                >
                    <Image
                        src={imageUrl}
                        alt={title}
                        fill
                        className={styles.video} // keeping class name for existing CSS rules
                        priority
                    />
                </div>
                <div className={styles.overlay}></div>

                <div className={styles.content}>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    <Link href="/collections/all" className={styles.btn}>Explore Drop</Link>
                </div>
            </div>
        </section>
    );
}
