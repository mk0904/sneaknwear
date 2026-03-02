// src/data/products.ts

export interface Product {
    id: string;
    brand: string;
    name: string;
    price: string;
    imageUrl: string;
    category?: string; // e.g., 'running', 'basketball', 'classics', etc.
}

export const products: Product[] = [
    { id: "1", brand: "SNEAK N'WEAR", name: "EVO SL WOVEN", price: "₹18,999", imageUrl: "/evo-sl.png", category: "running" },
    { id: "2", brand: "RETRO", name: "CHUCK TAYLOR ALL STAR", price: "₹6,499", imageUrl: "/retro-chuck.png", category: "classics" },
    { id: "3", brand: "PERFORMANCE", name: "ADI-SPEED PRO", price: "₹14,499", imageUrl: "/adi-speed.png", category: "running" },
    { id: "4", brand: "SNEAK N'WEAR", name: "SLIP ON V2", price: "₹12,499", imageUrl: "/slip-on.png", category: "classics" },
    { id: "5", brand: "LUXURY", name: "LEATHER HIGH-TOP", price: "₹24,999", imageUrl: "/hightop.png", category: "basketball" },
    { id: "6", brand: "STREETWEAR", name: "CHUNKY DAD SHOE", price: "₹16,499", imageUrl: "/chunky-dad.png", category: "running" },
    { id: "7", brand: "SKATE", name: "SUEDE LOW", price: "₹8,999", imageUrl: "/skate-suede.png", category: "classics" },
    { id: "8", brand: "TACTICAL", name: "TECHWEAR BOOT", price: "₹22,999", imageUrl: "/techwear-boot.png", category: "basketball" },
    { id: "9", brand: "RETRO", name: "VINTAGE RUNNER", price: "₹11,499", imageUrl: "/vintage-runner.png", category: "running" },
    { id: "10", brand: "STREETWEAR", name: "CHUNKY DAD 90", price: "₹15,499", imageUrl: "/chunky-dad.png", category: "running" },
    { id: "11", brand: "SKATE", name: "OLIVE GUM LOW", price: "₹9,999", imageUrl: "/skate-suede.png", category: "classics" },
    { id: "12", brand: "TACTICAL", name: "URBAN ASSAULT BOOT", price: "₹26,999", imageUrl: "/techwear-boot.png", category: "basketball" },
    { id: "13", brand: "RETRO", name: "70S TRACK RUNNER", price: "₹11,999", imageUrl: "/vintage-runner.png", category: "running" },
    { id: "14", brand: "SNEAK N'WEAR", name: "EVO SL NEON", price: "₹19,999", imageUrl: "/evo-sl.png", category: "running" },
    { id: "15", brand: "LUXURY", name: "HIGH-TOP BONE", price: "₹25,499", imageUrl: "/hightop.png", category: "basketball" },
    { id: "16", brand: "SNEAK N'WEAR", name: "FOAM CLOG", price: "₹11,499", imageUrl: "/slip-on.png", category: "classics" },
    { id: "17", brand: "LUXURY", name: "PREMIER HIGH", price: "₹23,999", imageUrl: "/hightop.png", category: "basketball" },
    { id: "18", brand: "SNEAK N'WEAR", name: "WOVEN PRO", price: "₹17,999", imageUrl: "/evo-sl.png", category: "running" },
    { id: "19", brand: "HOOPS", name: "COURT VISION", price: "₹8,499", imageUrl: "/retro-chuck.png", category: "basketball" },
    { id: "20", brand: "SNEAK N'WEAR", name: "SLIP ON CLOUD", price: "₹13,999", imageUrl: "/slip-on.png", category: "classics" },
    { id: "21", brand: "PERFORMANCE", name: "SPEED FORCE X", price: "₹15,499", imageUrl: "/adi-speed.png", category: "running" },
    { id: "22", brand: "SKATE", name: "STREET SB", price: "₹10,499", imageUrl: "/skate-suede.png", category: "classics" },
    { id: "23", brand: "TACTICAL", name: "COMBAT V2", price: "₹21,999", imageUrl: "/techwear-boot.png", category: "basketball" },
    { id: "24", brand: "STREETWEAR", name: "DAD CORE", price: "₹14,999", imageUrl: "/chunky-dad.png", category: "running" },
    { id: "25", brand: "RETRO", name: "HERITAGE RUN", price: "₹12,499", imageUrl: "/vintage-runner.png", category: "running" },
    { id: "26", brand: "SNEAK N'WEAR", name: "SUMMER SLIP-ON", price: "₹6,999", imageUrl: "/slip-on.png", category: "sale" },
    { id: "27", brand: "PERFORMANCE", name: "ADI-SPEED LITE", price: "₹8,499", imageUrl: "/adi-speed.png", category: "sale" },
    { id: "28", brand: "RETRO", name: "CHUCK TAYLOR BEIGE", price: "₹3,999", imageUrl: "/retro-chuck.png", category: "sale" },
    { id: "29", brand: "STREETWEAR", name: "CHUNKY DAD V1", price: "₹9,999", imageUrl: "/chunky-dad.png", category: "sale" },
];

export const getProductsByCategory = (category: string) => {
    return products.filter(p => p.category === category);
};

export const getProductById = (id: string) => {
    return products.find(p => p.id === id);
};
