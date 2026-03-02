"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import styles from "./CartSidebar.module.css";

export default function CartSidebar() {
    const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <>
            <div className={styles.overlay} onClick={() => setIsCartOpen(false)} />

            <div className={styles.sidebar}>
                <div className={styles.header}>
                    <h2>Your Cart ({items.length})</h2>
                    <button className={styles.closeBtn} onClick={() => setIsCartOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                <div className={styles.itemsList}>
                    {items.length === 0 ? (
                        <div className={styles.emptyCart}>
                            <ShoppingBag size={48} className={styles.emptyIcon} />
                            <p>Your cart is empty.</p>
                            <Link href="/collections/all" onClick={() => setIsCartOpen(false)} className={styles.continueBtn}>
                                Continue Shopping
                            </Link>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={`${item.id}-${item.size}`} className={styles.cartItem}>
                                <div className={styles.itemImageContainer}>
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.name}
                                        fill
                                        className={styles.itemImage}
                                    />
                                </div>
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemHeader}>
                                        <div>
                                            <span className={styles.itemBrand}>{item.brand}</span>
                                            <h3 className={styles.itemName}>{item.name}</h3>
                                        </div>
                                        <button
                                            className={styles.removeBtn}
                                            onClick={() => removeFromCart(item.id, item.size)}
                                            aria-label="Remove item"
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>

                                    <div className={styles.itemSize}>Size: {item.size}</div>

                                    <div className={styles.itemFooter}>
                                        <div className={styles.quantityControls}>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.id, item.size, -1)}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className={styles.qty}>{item.quantity}</span>
                                            <button
                                                className={styles.qtyBtn}
                                                onClick={() => updateQuantity(item.id, item.size, 1)}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <span className={styles.itemPrice}>{item.price}</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className={styles.footer}>
                        <div className={styles.summaryRow}>
                            <span>Subtotal</span>
                            <span>₹{cartTotal.toLocaleString('en-IN')}</span>
                        </div>
                        <p className={styles.taxNote}>Taxes and shipping calculated at checkout</p>

                        <button
                            className={styles.checkoutBtn}
                            onClick={() => alert("Checkout flow simulating... Redirecting to Stripe/Razorpay.")}
                        >
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
