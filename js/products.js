/**
 * Coorg Coffee Store - Official Product Database
 * Authentic specialty food products from Kodagu (Coorg), Karnataka.
 */

const WHATSAPP_NUMBER = "918904453918";

const PRODUCTS_DATA = [
    {
        id: "coorg-coffee-powder-normal",
        name: "Coorg Coffee Powder Normal",
        category: "Coffee",
        price: 510,
        prevPrice: 560,
        weight: "500g",
        weightOptions: ["500g", "1kg"],
        weightPrices: {
            "500g": 510,
            "1kg": 930
        },
        image: "assets/images/product-coffee-filter.webp",
        gallery: [
            "assets/images/product-coffee-filter.webp",
            "assets/images/hero.webp"
        ],
        shortDesc: "Traditional daily-brew Coorg estate coffee powder with rich aroma, balanced roast, and deep flavor.",
        fullDesc: "Crafted from hand-selected shade-grown coffee beans cultivated in the high-altitude estates of Kodagu. Slow roasted to a medium-dark profile, offering an earthy aroma, rich body, and smooth chocolatey finish perfect for everyday brewing.",
        ingredients: "100% Pure Coorg Estate Coffee Beans (Arabica & Robusta Blend).",
        origin: "Madikeri & Virajpet Estates, Kodagu",
        badge: "POPULAR",
        inStock: true,
        rating: 4.9,
        reviewsCount: 142
    },
    {
        id: "coorg-filter-coffee-powder",
        name: "Coorg Filter Coffee Powder",
        category: "Coffee",
        price: 570,
        prevPrice: 620,
        weight: "500g",
        weightOptions: ["500g", "1kg"],
        weightPrices: {
            "500g": 570,
            "1kg": 990
        },
        image: "assets/images/product-coffee-filter.webp",
        gallery: [
            "assets/images/product-coffee-filter.webp",
            "assets/images/hero.webp"
        ],
        shortDesc: "Authentic 80:20 Arabica-Robusta blend with chicory crafted specifically for South Indian brass filter coffee.",
        fullDesc: "Sourced directly from shade-grown high-altitude plantations in Somwarpet and Madikeri. Ground to a medium-fine consistency for traditional South Indian brass filters. Yields a thick, aromatic decoction with velvety crema, caramel undertones, and robust strength.",
        ingredients: "80% Pure Coorg Arabica & Robusta Coffee, 20% High-Grade Chicory.",
        origin: "Somwarpet & Madikeri, Kodagu (Altitude: 1,100m)",
        badge: "BESTSELLER",
        inStock: true,
        rating: 4.95,
        reviewsCount: 218
    },
    {
        id: "coorg-arabica-coffee-powder",
        name: "Coorg Arabica Coffee Powder",
        category: "Coffee",
        price: 1300,
        prevPrice: 1450,
        weight: "1kg",
        weightOptions: ["1kg"],
        weightPrices: {
            "1kg": 1300
        },
        image: "assets/images/product-coffee-filter.webp",
        gallery: [
            "assets/images/product-coffee-filter.webp",
            "assets/images/hero.webp"
        ],
        shortDesc: "100% Pure single-origin high-altitude Arabica plantation coffee powder with delicate aroma and subtle sweetness.",
        fullDesc: "Handpicked from mist-covered estate heights above 1,200 meters in Kodagu. 100% pure shade-grown Arabica beans, gently roasted to preserve delicate floral fragrance, bright notes of wild honey, and a silky smooth finish with zero harshness.",
        ingredients: "100% Single-Origin Coorg Plantation Arabica Coffee.",
        origin: "High-Altitude Estates, Madikeri, Kodagu (Altitude: 1,250m)",
        badge: "PREMIUM",
        inStock: true,
        rating: 5.0,
        reviewsCount: 96
    },
    {
        id: "coorg-black-pepper-powder",
        name: "Coorg Black Pepper Powder",
        category: "Spices",
        price: 550,
        prevPrice: 600,
        weight: "500g",
        weightOptions: ["500g", "1kg"],
        weightPrices: {
            "500g": 550,
            "1kg": 1000
        },
        image: "assets/images/product-pepper-powder.webp",
        gallery: [
            "assets/images/product-pepper-powder.webp",
            "assets/images/product-pepper-whole.webp"
        ],
        shortDesc: "Freshly stone-ground Coorg black pepper powder packed with volatile oils and fiery highland aroma.",
        fullDesc: "Ground in micro-batches from freshly harvested Coorg whole peppercorns. Cold stone-ground to prevent heat buildup and preserve natural essential oils. Imparts clean, lingering heat and a sharp, fragrant punch to stews, eggs, roasts, and soups.",
        ingredients: "100% Pure Stone-Ground Coorg Black Pepper.",
        origin: "Virajpet & Siddapur, Kodagu",
        badge: "BESTSELLER",
        inStock: true,
        rating: 4.9,
        reviewsCount: 134
    },
    {
        id: "coorg-pandi-curry-masala",
        name: "Pandi Curry Masala",
        category: "Masala",
        price: 450,
        prevPrice: 500,
        weight: "500g",
        weightOptions: ["500g", "1kg"],
        weightPrices: {
            "500g": 450,
            "1kg": 900
        },
        image: "assets/images/product-pork-masala.webp",
        gallery: [
            "assets/images/product-pork-masala.webp",
            "assets/images/product-sour-water.webp"
        ],
        shortDesc: "Authentic dark-roasted Kodava pork curry spice blend prepared by traditional heritage recipe.",
        fullDesc: "The culinary crown jewel of Kodagu. Whole coriander, cumin, mustard seeds, fenugreek, and Coorg black pepper are slow-roasted until dark and smoky, then finely ground according to centuries-old Kodava family recipes. Essential for authentic, dark, fiery Coorg Pandi Curry, mushroom roasts, and wild meat preparations.",
        ingredients: "Dry-Roasted Coriander, Cumin, Coorg Black Pepper, Mustard, Fenugreek, Cloves, Cinnamon, Star Anise.",
        origin: "Heritage Kodava Kitchens, Virajpet, Kodagu",
        badge: "TRADITIONAL",
        inStock: true,
        rating: 4.98,
        reviewsCount: 240
    },
    {
        id: "coorg-pure-wild-honey",
        name: "Honey (Pure Wild Forest)",
        category: "Honey",
        price: 550,
        prevPrice: 620,
        weight: "500ml",
        weightOptions: ["500ml", "1 Litre"],
        weightPrices: {
            "500ml": 550,
            "1 Litre": 1100
        },
        image: "assets/images/product-wild-honey.webp",
        gallery: [
            "assets/images/product-wild-honey.webp",
            "assets/images/story-landscape.webp"
        ],
        shortDesc: "Raw, unheated wild forest honey gathered from high-canopy bee hives in the Brahmagiri rainforests.",
        fullDesc: "100% Raw, unfiltered honey sustainably harvested by indigenous tribal honey hunters from wild hives high in the Western Ghats rainforest canopy. Contains natural pollen, enzymes, and floral nectar from coffee blossom and wild medicinal jungle flora. Rich golden amber color with a deep, complex sweetness.",
        ingredients: "100% Pure Raw Wild Forest Honey (Unpasteurized).",
        origin: "Brahmagiri Rainforest Canopies, Kodagu",
        badge: "100% RAW",
        inStock: true,
        rating: 4.9,
        reviewsCount: 112
    },
    {
        id: "coorg-kachampuli-sour-water",
        name: "Kachampuli (Coorg Sour Water)",
        category: "Traditional",
        price: 1300,
        prevPrice: 1450,
        weight: "Bottle",
        weightOptions: ["Bottle"],
        weightPrices: {
            "Bottle": 1300
        },
        image: "assets/images/product-sour-water.webp",
        gallery: [
            "assets/images/product-sour-water.webp",
            "assets/images/product-pork-masala.webp"
        ],
        shortDesc: "Authentic slow-simmered Garcinia fruit dark vinegar reduction. The secret ingredient of Coorg cooking.",
        fullDesc: "Kachampuli is Coorg's legendary dark sour vinegar extract, made by fermenting and simmering the juice of wild Kodampuli (Panapuli / Garcinia) fruits until it turns into a thick, glossy, ruby-black reduction. Just a few drops at the end of cooking impart an exquisite sour-tangy depth to Kodava curries, fries, and gravies.",
        ingredients: "100% Wild Garcinia Cambogia (Kodampuli) Fruit Extract.",
        origin: "Forest Fringe Villages, Southern Kodagu",
        badge: "HERITAGE",
        inStock: true,
        rating: 5.0,
        reviewsCount: 158
    }
];

// Helper functions for accessing product data
function getProductById(id) {
    return PRODUCTS_DATA.find(p => p.id === id);
}

function getProductsByCategory(category) {
    if (!category || category === "All") return PRODUCTS_DATA;
    return PRODUCTS_DATA.filter(p => p.category.toLowerCase() === category.toLowerCase());
}

function searchProductsData(query) {
    if (!query) return PRODUCTS_DATA;
    const q = query.toLowerCase().trim();
    return PRODUCTS_DATA.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.fullDesc.toLowerCase().includes(q)
    );
}

// Generate direct WhatsApp ordering URL
function getWhatsAppOrderUrl(productName, weight, price, quantity = 1) {
    const text = `Hello Coorg Coffee Store! I would like to order:\n\n*Product:* ${productName}\n*Package / Weight:* ${weight}\n*Quantity:* ${quantity}\n*Total Price:* ₹${price * quantity}\n\nPlease share the payment details and delivery time to my address.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
