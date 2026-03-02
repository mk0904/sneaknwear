"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product } from "@/data/products";

export interface CartItem extends Product {
    quantity: number;
    size: string;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (product: Product, size: string) => void;
    removeFromCart: (productId: string, size: string) => void;
    updateQuantity: (productId: string, size: string, delta: number) => void;
    cartTotal: number;
    cartCount: number;
    isCartOpen: boolean;
    setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Hydrate cart from localStorage on mount
    useEffect(() => {
        setIsMounted(true);
        const savedCart = localStorage.getItem('sneaknwear_cart');
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Could not parse cart from localStorage");
            }
        }
    }, []);

    // Sync cart to localStorage whenever it changes
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('sneaknwear_cart', JSON.stringify(items));
        }
    }, [items, isMounted]);

    const addToCart = (product: Product, size: string) => {
        setItems((prevItems) => {
            const existingItem = prevItems.find(
                (item) => item.id === product.id && item.size === size
            );

            if (existingItem) {
                return prevItems.map((item) =>
                    item.id === product.id && item.size === size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [...prevItems, { ...product, quantity: 1, size }];
        });
        setIsCartOpen(true); // Auto-open cart when adding items
    };

    const removeFromCart = (productId: string, size: string) => {
        setItems((prevItems) =>
            prevItems.filter((item) => !(item.id === productId && item.size === size))
        );
    };

    const updateQuantity = (productId: string, size: string, delta: number) => {
        setItems((prevItems) =>
            prevItems.map((item) => {
                if (item.id === productId && item.size === size) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };

    // Convert Indian Rupee strings to numbers for cart calculation
    const parsePrice = (priceStr: string) => {
        return parseInt(priceStr.replace(/[^0-9]/g, ""), 10);
    };

    const cartTotal = items.reduce(
        (total, item) => total + parsePrice(item.price) * item.quantity,
        0
    );

    const cartCount = items.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                cartTotal,
                cartCount,
                isCartOpen,
                setIsCartOpen,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
