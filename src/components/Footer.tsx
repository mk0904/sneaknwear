"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Twitter, Facebook, Check } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        setSubscribed(true);
        setTimeout(() => setSubscribed(false), 3000);
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                {/* Brand Column */}
                <div className={styles.brand}>
                    <Link href="/" className={styles.logo}>
                        SNEAK N'WEAR
                    </Link>
                    <p className={styles.desc}>
                        Premium sneaker culture. Elevate your everyday aesthetic with hand-picked heat and timeless classics.
                    </p>
                </div>

                {/* Links Columns */}
                <div className={styles.column}>
                    <h4>Shop</h4>
                    <div className={styles.links}>
                        <Link href="/collections/all" className={styles.link}>New Arrivals</Link>
                        <Link href="/collections/running" className={styles.link}>Running</Link>
                        <Link href="/collections/basketball" className={styles.link}>Basketball</Link>
                        <Link href="/collections/classics" className={styles.link}>Classics</Link>
                        <Link href="/collections/sale" className={styles.link}>Sale</Link>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4>Support</h4>
                    <div className={styles.links}>
                        <Link href="/faq" className={styles.link}>FAQ</Link>
                        <Link href="/returns" className={styles.link}>Returns</Link>
                        <Link href="/shipping" className={styles.link}>Shipping</Link>
                        <Link href="/contact" className={styles.link}>Contact Us</Link>
                    </div>
                </div>

                {/* Newsletter */}
                <div className={styles.column}>
                    <h4>Newsletter</h4>
                    <div className={styles.newsletter}>
                        <p className={styles.desc}>Stay connected. Exclusive drops to your inbox.</p>
                        <form className={styles.inputGroup} onSubmit={handleSubscribe}>
                            <input type="email" placeholder="Email Address" className={styles.input} required />
                            <button type="submit" className={styles.subscribeBtn} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center' }}>
                                {subscribed ? <><Check size={16} /> Subscribed</> : "Subscribe"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <p>&copy; {new Date().getFullYear()} SNEAK N'WEAR. All rights reserved.</p>
                <div className={styles.socials}>
                    <Link href="#" className={styles.socialIcon} aria-label="Instagram">
                        <Instagram size={20} />
                    </Link>
                    <Link href="#" className={styles.socialIcon} aria-label="Twitter">
                        <Twitter size={20} />
                    </Link>
                    <Link href="#" className={styles.socialIcon} aria-label="Facebook">
                        <Facebook size={20} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
