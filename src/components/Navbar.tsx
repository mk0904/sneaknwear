"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import SearchModal from "./SearchModal";
import styles from "./Navbar.module.css";

const navItems = [
    { label: "New Arrivals", href: "/collections/all" },
    { label: "Running", href: "/collections/running" },
    { label: "Basketball", href: "/collections/basketball" },
    { label: "Classics", href: "/collections/classics" },
    { label: "Brands", href: "/collections/brands" },
];

export default function Navbar() {
    const { setIsCartOpen, cartCount } = useCart();
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.navContainer}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    SNEAK N'WEAR
                </Link>

                {/* Desktop Navigation */}
                <nav className={styles.navLinks}>
                    {navItems.map((item) => (
                        <Link key={item.label} href={item.href} className={styles.navLink}>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Icons */}
                <div className={styles.icons}>
                    <button
                        className={styles.iconBtn}
                        aria-label="Search"
                        onClick={() => setIsSearchOpen(true)}
                    >
                        <Search size={20} strokeWidth={2.5} />
                    </button>
                    <Link href="/profile" className={styles.iconBtn} aria-label="User Account">
                        <User size={20} strokeWidth={2.5} />
                    </Link>
                    <button
                        className={styles.iconBtn}
                        aria-label="Shopping Cart"
                        onClick={() => setIsCartOpen(true)}
                    >
                        <ShoppingBag size={20} strokeWidth={2.5} />
                        {cartCount > 0 && (
                            <span className={styles.cartBadge}>{cartCount}</span>
                        )}
                    </button>
                </div>
            </div>

            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />
        </header>
    );
}
