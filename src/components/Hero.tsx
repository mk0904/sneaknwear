"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Hero.module.css";

export interface HeroSlideData {
    url: string;
    urlMobile?: string;
    title?: string;
    subtitle?: string;
    bgDark: string;
    accent: string;
    accentHover: string;
}

export default function Hero({ heroSlides = [] }: { heroSlides?: HeroSlideData[] }) {
    const [currentSlide, setCurrentSlide] = useState(0);

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
    };

    // Auto-play interval
    useEffect(() => {
        if (heroSlides.length <= 1) return;
        const interval = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(interval);
    }, [heroSlides.length]);

    // Dynamic theme update based on current slide
    useEffect(() => {
        if (heroSlides.length === 0) return;
        const slide = heroSlides[currentSlide];

        document.documentElement.style.setProperty("--bg-dark", slide.bgDark);
        document.documentElement.style.setProperty("--accent", slide.accent);
        document.documentElement.style.setProperty("--accent-hover", slide.accentHover);

        // Cleanup to default on unmount could be done here, but usually page persistent is fine
    }, [currentSlide, heroSlides]);

    return (
        <section className={styles.hero}>
            {heroSlides.map((slide, index) => (
                <div
                    key={slide.url}
                    className={styles.heroImageContainer}
                    style={{ opacity: index === currentSlide ? 1 : 0, transition: 'opacity 0.8s ease-in-out' }}
                >
                    {slide.urlMobile ? (
                        <>
                            <Image
                                src={slide.url}
                                alt={`Hero Sneaker Image Desktop ${index + 1}`}
                                fill
                                priority={index === 0}
                                className={`${styles.heroImage} ${styles.desktopOnly}`}
                            />
                            <Image
                                src={slide.urlMobile}
                                alt={`Hero Sneaker Image Mobile ${index + 1}`}
                                fill
                                priority={index === 0}
                                className={`${styles.heroImage} ${styles.mobileOnly}`}
                            />
                        </>
                    ) : (
                        <Image
                            src={slide.url}
                            alt={`Hero Sneaker Image ${index + 1}`}
                            fill
                            priority={index === 0}
                            className={styles.heroImage}
                        />
                    )}
                </div>
            ))}

            <div className={styles.overlay}></div>

            <div className={styles.content}>
                <h1 className={`${styles.title} animate-fade-in`} key={`title-${currentSlide}`}>
                    {heroSlides[currentSlide]?.title || "EVO SL"}
                </h1>
                <p className={`${styles.subtitle} animate-fade-in`} style={{ animationDelay: "0.2s" }} key={`subtitle-${currentSlide}`}>
                    {heroSlides[currentSlide]?.subtitle || "Experience the latest in performance engineering and streetwear aesthetics."}
                </p>
                <Link href="/collections/all" className={`${styles.ctaBtn} animate-fade-in`} style={{ animationDelay: "0.4s" }} key={`btn-${currentSlide}`}>
                    Shop Now
                </Link>
            </div>

            {heroSlides.length > 1 && (
                <div className={styles.navArrows}>
                    <button className={styles.arrowBtn} aria-label="Previous Slide" onClick={prevSlide}>
                        <ChevronLeft size={24} />
                    </button>
                    <button className={styles.arrowBtn} aria-label="Next Slide" onClick={nextSlide}>
                        <ChevronRight size={24} />
                    </button>
                </div>
            )}
        </section>
    );
}
