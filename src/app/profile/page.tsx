"use client";

import React, { useState } from "react";
import styles from "./page.module.css";
import { Package, Heart, Settings, LogOut, ChevronRight, X } from "lucide-react";
import Image from "next/image";

// Mock Order History Data
const mockOrders = [
    {
        id: "ORD-9281-XT",
        date: "Oct 12, 2026",
        status: "Delivered",
        total: "₹18,999",
        items: [
            { name: "EVO SL WOVEN", size: "UK 9", imageUrl: "/evo-sl.png" }
        ]
    },
    {
        id: "ORD-4451-AB",
        date: "Sep 04, 2026",
        status: "Delivered",
        total: "₹24,999",
        items: [
            { name: "LEATHER HIGH-TOP", size: "UK 9.5", imageUrl: "/hightop.png" }
        ]
    }
];

// Mock Wishlist Data
const mockWishlist = [
    { name: "ADI-SPEED PRO", price: "₹14,499", imageUrl: "/adi-speed.png", isNew: true },
    { name: "TECHWEAR BOOT", price: "₹22,999", imageUrl: "/techwear-boot.png", isNew: false },
    { name: "CHUNKY DAD SHOE", price: "₹16,499", imageUrl: "/chunky-dad.png", isNew: false },
];

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState<"orders" | "wishlist" | "settings">("orders");
    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>

                <div className={styles.header}>
                    <div className={styles.avatar}>JD</div>
                    <div className={styles.userInfo}>
                        <h1 className={styles.name}>John Doe</h1>
                        <p className={styles.email}>john.doe@example.com</p>
                    </div>
                </div>

                <div className={styles.dashboardLayout}>
                    {/* Sidebar Navigation */}
                    <aside className={styles.sidebar}>
                        <nav className={styles.navMenu}>
                            <button
                                className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
                                onClick={() => setActiveTab('orders')}
                            >
                                <Package size={20} />
                                <span>Order History</span>
                                <ChevronRight size={16} className={styles.arrow} />
                            </button>
                            <button
                                className={`${styles.navItem} ${activeTab === 'wishlist' ? styles.active : ''}`}
                                onClick={() => setActiveTab('wishlist')}
                            >
                                <Heart size={20} />
                                <span>Wishlist</span>
                                <ChevronRight size={16} className={styles.arrow} />
                            </button>
                            <button
                                className={`${styles.navItem} ${activeTab === 'settings' ? styles.active : ''}`}
                                onClick={() => setActiveTab('settings')}
                            >
                                <Settings size={20} />
                                <span>Account Settings</span>
                                <ChevronRight size={16} className={styles.arrow} />
                            </button>
                            <button className={`${styles.navItem} ${styles.logoutText}`}>
                                <LogOut size={20} />
                                <span>Log Out</span>
                            </button>
                        </nav>
                    </aside>

                    {/* Main Content Area */}
                    <div className={styles.mainContent}>
                        {activeTab === 'orders' && (
                            <>
                                <h2 className={styles.sectionTitle}>Recent Orders</h2>
                                <div className={styles.ordersList}>
                                    {mockOrders.map((order) => (
                                        <div key={order.id} className={styles.orderCard}>
                                            <div className={styles.orderHeader}>
                                                <div>
                                                    <p className={styles.orderId}>Order #{order.id}</p>
                                                    <p className={styles.orderDate}>{order.date}</p>
                                                </div>
                                                <div className={styles.orderStatusBlock}>
                                                    <span className={styles.orderStatus}>{order.status}</span>
                                                    <p className={styles.orderTotal}>{order.total}</p>
                                                </div>
                                            </div>

                                            <div className={styles.orderItems}>
                                                {order.items.map((item, idx) => (
                                                    <div key={idx} className={styles.itemRow}>
                                                        <div className={styles.itemImageWrapper}>
                                                            <Image
                                                                src={item.imageUrl}
                                                                alt={item.name}
                                                                fill
                                                                className={styles.itemImage}
                                                            />
                                                        </div>
                                                        <div className={styles.itemMeta}>
                                                            <p className={styles.itemName}>{item.name}</p>
                                                            <p className={styles.itemSize}>Size: {item.size}</p>
                                                        </div>
                                                        <button className={styles.reorderBtn}>Buy Again</button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeTab === 'wishlist' && (
                            <>
                                <h2 className={styles.sectionTitle}>Your Wishlist</h2>
                                <div className={styles.wishlistGrid}>
                                    {mockWishlist.map((item, idx) => (
                                        <div key={idx} className={styles.wishlistCard}>
                                            <div className={styles.wishlistImageWrapper}>
                                                {item.isNew && <span className={styles.newBadge}>Just In</span>}
                                                <Image src={item.imageUrl} alt={item.name} fill className={styles.wishlistImage} />
                                                <button className={styles.removeWishlistBtn}>
                                                    <X size={16} />
                                                </button>
                                            </div>
                                            <div className={styles.wishlistInfo}>
                                                <h3 className={styles.wishlistName}>{item.name}</h3>
                                                <p className={styles.wishlistPrice}>{item.price}</p>
                                                <button className={styles.moveToCartBtn}>Move to Cart</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {activeTab === 'settings' && (
                            <>
                                <h2 className={styles.sectionTitle}>Account Settings</h2>
                                <div className={styles.settingsForm}>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>Full Name</label>
                                        <input type="text" className={styles.input} defaultValue="John Doe" />
                                    </div>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>Email Address</label>
                                        <input type="email" className={styles.input} defaultValue="john.doe@example.com" />
                                    </div>
                                    <h3 className={styles.subSectionTitle}>Shipping Address</h3>
                                    <div className={styles.formGroup}>
                                        <label className={styles.label}>Street Address</label>
                                        <input type="text" className={styles.input} defaultValue="123 Sneakerhead Avenue" />
                                    </div>
                                    <div className={styles.formRow}>
                                        <div className={styles.formGroup}>
                                            <label className={styles.label}>City</label>
                                            <input type="text" className={styles.input} defaultValue="Mumbai" />
                                        </div>
                                        <div className={styles.formGroup}>
                                            <label className={styles.label}>Postal Code</label>
                                            <input type="text" className={styles.input} defaultValue="400001" />
                                        </div>
                                    </div>
                                    <button className={styles.saveSettingsBtn}>Save Changes</button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
