export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    category: 'mens' | 'womens' | 'footwear' | 'accessories' | 'kids' | 'cosmetics';
    badge?: { text: string; color: string };
    rating: number;
    date: string;
    reviews?: { user: string; rating: number; comment: string; date: string }[];
}

export const products: Product[] = [
    {
        id: 1,
        name: "Classic Navy Blazer",
        description: "A timeless navy blazer meticulously crafted from premium wool blend. Features a slim fit, notched lapels, and sophisticated gold-tone buttons. Perfect for the modern gentleman's professional and social engagements.",
        price: 4999,
        originalPrice: 6999,
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'mens',
        badge: { text: "BESTSELLER", color: "bg-blue-600" },
        rating: 4.8,
        date: "2026-01-15"
    },
    {
        id: 2,
        name: "Silk Emerald Evening Gown",
        description: "Exquisite emerald green evening gown crafted from 100% pure Mulberry silk. Designed with an elegant cowl neck and a subtle side slit, this floor-length masterpiece radiates luxury and grace for your most special occasions.",
        price: 8499,
        originalPrice: 12000,
        image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'womens',
        badge: { text: "NEW ARRIVAL", color: "bg-purple-600" },
        rating: 4.9,
        date: "2026-02-01",
        reviews: [
            { user: "Priya S.", rating: 5, comment: "Absolutely stunning dress. The silk is high quality and it fits like a glove.", date: "2026-02-05" },
            { user: "Ananya K.", rating: 5, comment: "Wore this to a gala and received so many compliments. Worth every penny.", date: "2026-02-07" }
        ]
    },
    {
        id: 3,
        name: "Urban Explorer Boots",
        description: "Heavy-duty yet stylish urban boots featuring weather-resistant genuine leather and a rugged lug sole. Built for durability and comfort with memory foam insoles, ideal for navigating city streets and outdoor adventures alike.",
        price: 3599,
        image: "https://images.unsplash.com/photo-1455095692583-a6db7b07d3f3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'footwear',
        rating: 4.6,
        date: "2025-12-10"
    },
    {
        id: 4,
        name: "Titanium Chronograph Watch",
        description: "Precision-engineered chronograph watch featuring a lightweight titanium case and a scratch-resistant sapphire crystal. Boasts water resistance up to 100m and a sophisticated minimalist aesthetic that complements any professional attire.",
        price: 12999,
        originalPrice: 15499,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        badge: { text: "PREMIUM", color: "bg-amber-600" },
        rating: 5.0,
        date: "2026-01-20"
    },
    {
        id: 5,
        name: "Cashmere Grey Turtleneck",
        description: "Incredibly soft grey turtleneck sweater knitted from Grade-A Mongolian cashmere. Offers unmatched warmth and lightweight comfort, making it a versatile staple for layering during the colder months.",
        price: 2999,
        image: "https://images.unsplash.com/photo-1609360075696-72d2fb9da98e?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'mens',
        rating: 4.7,
        date: "2025-11-05"
    },
    {
        id: 6,
        name: "Leather Chelsea Boots",
        description: "Classic black Chelsea boots crafted from polished full-grain leather. Features flexible elastic side panels and a durable rubber outsole for a sleek silhouette that transitions effortlessly from day to night.",
        price: 4299,
        originalPrice: 5500,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'footwear',
        badge: { text: "COLLECTION", color: "bg-gray-800" },
        rating: 4.5,
        date: "2026-01-05"
    },
    {
        id: 7,
        name: "Bohemian Floral Maxi Dress",
        description: "Breathable cotton maxi dress featuring a vibrant hand-pressed floral print and adjustable tie-straps. Its flowing silhouette and lightweight fabric make it the quintessential choice for summer garden parties or coastal getaways.",
        price: 3299,
        image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'womens',
        rating: 4.4,
        date: "2026-01-28"
    },
    {
        id: 8,
        name: "Minimalist Leather Backpack",
        description: "Architectural and minimalist backpack crafted from premium vegetable-tanned leather. Features a dedicated 15-inch laptop sleeve and hidden anti-theft pockets, blending high fashion with everyday utility.",
        price: 5499,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        rating: 4.7,
        date: "2025-12-25"
    },
    {
        id: 9,
        name: "Linen Tailored Trousers",
        description: "Sophisticated charcoal grey trousers tailored from high-quality European linen. Designed for breathability and style, featuring a sharp crease and a modern tapered leg for a polished warm-weather look.",
        price: 2499,
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=697&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'mens',
        rating: 4.3,
        date: "2026-02-05"
    },
    {
        id: 10,
        name: "Urban Winter Jacket",
        description: "Heavy-duty waterproof winter jacket engineered with advanced thermal lining and a detachable faux-fur hood. Designed to withstand extreme cold while maintaining a sleek, urban silhouette suitable for city commuting.",
        price: 7199,
        originalPrice: 9999,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'mens',
        badge: { text: "SALE", color: "bg-red-500" },
        rating: 4.5,
        date: "2025-11-20"
    },
    {
        id: 11,
        name: "Designer Leather Handbag",
        description: "Luxurious top-grain leather handbag featuring handcrafted stitching and multiple organized compartments. Includes an adjustable shoulder strap and signature gold-plated hardware for a sophisticated touch to any outfit.",
        price: 11999,
        image: "https://plus.unsplash.com/premium_photo-1664392147011-2a720f214e01?q=80&w=878&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'accessories',
        badge: { text: "NEW", color: "bg-purple-600" },
        rating: 5.0,
        date: "2026-02-02"
    },
    {
        id: 12,
        name: "Pro Running Shoes",
        description: "High-performance running shoes designed for marathon comfort. Featuring responsive nitrogen-infused foam cushioning and a breathable engineered mesh upper for maximum ventilation and propulsion.",
        price: 9599,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'footwear',
        rating: 4.2,
        date: "2025-10-15"
    },
    {
        id: 13,
        name: "Classic Denim Overalls",
        description: "Heritage-inspired denim overalls crafted from durable 14oz organic cotton. Features adjustable brass buckles and multiple utility pockets, offering a perfect blend of nostalgic style and modern comfort.",
        price: 4799,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'womens',
        badge: { text: "MUST HAVE", color: "bg-purple-500" },
        rating: 4.8,
        date: "2026-01-10"
    },
    {
        id: 14,
        name: "Minimalist Gold Watch",
        description: "An elegant timepiece featuring an ultra-slim 18K gold-plated case and a genuine Italian leather strap. Driven by a precise Swiss quartz movement, it embodies true minimalist luxury for everyday wear.",
        price: 15999,
        image: "https://images.unsplash.com/photo-1636289141131-389e44e981c0?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'accessories',
        rating: 5.0,
        date: "2025-09-30"
    },
    {
        id: 15,
        name: "Silk Floral Scarf",
        description: "Delicate hand-painted scarf made from 100% pure Charmeuse silk. Features a vibrant, multi-tonal floral pattern inspired by vintage botanical illustrations, perfect for adding a pop of color to neutral tones.",
        price: 2799,
        originalPrice: 3999,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        badge: { text: "CRAFTED", color: "bg-blue-500" },
        rating: 4.7,
        date: "2026-01-25"
    },
    {
        id: 16,
        name: "Denim Duckling Overalls",
        description: "Adorable miniature denim overalls with reinforced knees and soft cotton lining. Featuring cute duckling embroidery, perfect for playdates and park adventures.",
        price: 1999,
        image: "https://images.unsplash.com/photo-1647621148786-bc6eb3ab8820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        badge: { text: "KIDS PICK", color: "bg-green-500" },
        rating: 4.9,
        date: "2026-02-05"
    },
    {
        id: 17,
        name: "Rainbow Cloud Sweater",
        description: "Super-soft knitted sweater with a colorful 3D rainbow and cloud design. Made from hypoallergenic cotton to keep your little one cozy and irritation-free.",
        price: 1599,
        image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'kids',
        rating: 4.8,
        date: "2026-01-20"
    },
    {
        id: 18,
        name: "Dino-Roar Rain Boots",
        description: "Bright yellow waterproof rain boots with dinosaur spike details and easy-pull handles. Fun, durable, and ready for the biggest puddles!",
        price: 1299,
        image: "https://images.unsplash.com/photo-1708661758229-fb1e73852b91?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        rating: 4.7,
        date: "2026-02-01"
    },
    {
        id: 19,
        name: "Floral Petal Sundress",
        description: "Elegant lightweight sundress with hand-smocked detailing and a delicate daisy print. Ideal for summer outings and staying cool in the sun.",
        price: 2299,
        image: "https://images.unsplash.com/photo-1586775097589-eb210940abb3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        badge: { text: "SUMMER", color: "bg-yellow-500" },
        rating: 4.6,
        date: "2026-02-06"
    },
    {
        id: 20,
        name: "Mini-Adventurer Cargo Pants",
        description: "Rugged cargo pants with multiple pockets for all those found treasures. Designed with an adjustable elastic waistband to grow with your child.",
        price: 1799,
        image: "https://images.unsplash.com/photo-1681551210466-a03ef45baed5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        rating: 4.5,
        date: "2026-01-15"
    },
    {
        id: 21,
        name: "Little Captain's Pjs",
        description: "Cozy two-piece pajama set with a nautical anchor print. Crafted from 100% organic cotton for the sweetest dreams.",
        price: 999,
        image: "https://images.unsplash.com/photo-1752047763304-df3b84798b37?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        rating: 5.0,
        date: "2026-02-01"
    },
    {
        id: 22,
        name: "Starry Night Bomber",
        description: "Cool black bomber jacket with glow-in-the-dark star patches. Lightweight but warm, perfect for evening strolls.",
        price: 3499,
        image: "https://images.unsplash.com/photo-1727515546577-f7d82a47b51d?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'kids',
        badge: { text: "TRENDING", color: "bg-primary" },
        rating: 4.4,
        date: "2026-01-25"
    },
    {
        id: 23,
        name: "Classic Plaid Shirt",
        description: "Smart-casual plaid button-up shirt in red and navy. Durable fabric that stands up to active play while looking sharp.",
        price: 1499,
        image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'kids',
        rating: 4.3,
        date: "2025-12-20"
    },
    {
        id: 24,
        name: "Midnight Velvet Lipstick",
        description: "Deep burgundy matte lipstick with a velvet finish. Long-lasting formula enriched with Vitamin E and Jojoba oil for hydrated, beautiful lips.",
        price: 1299,
        image: "https://plus.unsplash.com/premium_photo-1677526496932-1b4bddeee554?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'cosmetics',
        badge: { text: "CHIC", color: "bg-rose-600" },
        rating: 4.8,
        date: "2026-02-04"
    },
    {
        id: 25,
        name: "Golden Hour Glow Serum",
        description: "Infused with 24K gold flakes and Hyaluronic Acid, this serum provides an instant radiant glow while deeply nourishing the skin barrier.",
        price: 3599,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'cosmetics',
        badge: { text: "PREMIUM", color: "bg-amber-500" },
        rating: 4.9,
        date: "2026-01-28"
    },
    {
        id: 26,
        name: "Amethyst Eyeshadow Palette",
        description: "A stunning 12-shade palette featuring rich purples, shimmering amethysts, and soft mauves. Highly pigmented and incredibly blendable.",
        price: 2499,
        image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'cosmetics',
        rating: 4.7,
        date: "2026-02-01"
    },
    {
        id: 27,
        name: "Rosewater Refreshing Mist",
        description: "Pure organic rosewater mist to hydrate and refresh your face throughout the day. Perfect for setting makeup or a quick midday pick-me-up.",
        price: 899,
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'cosmetics',
        rating: 5.0,
        date: "2026-01-15"
    },
    {
        id: 28,
        name: "Noir Long-Wear Eyeliner",
        description: "Smudge-proof, waterproof carbon black eyeliner with an ultra-fine tip for precision application. Stays bold for up to 24 hours.",
        price: 799,
        image: "https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'cosmetics',
        rating: 4.6,
        date: "2026-02-05"
    },
    {
        id: 29,
        name: "Botanical Face Oil",
        description: "A blend of 10 botanical oils designed to balance and repair. Absorbs quickly without greasy residue, leaving skin soft and elastic.",
        price: 4299,
        image: "https://images.unsplash.com/photo-1617897903246-719242758050?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'cosmetics',
        rating: 4.8,
        date: "2025-12-10"
    },
    {
        id: 30,
        name: "Pearl Infusion Nail Polish",
        description: "High-shine nail lacquer with real pearl dust for a sophisticated, iridescent finish. Formaldehyde-free and chip-resistant.",
        price: 599,
        image: "https://images.unsplash.com/photo-1558108545-a0f86eda7d55?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'cosmetics',
        rating: 4.4,
        date: "2026-01-20"
    },
    {
        id: 31,
        name: "Santal Exquisite Parfum",
        description: "A captivating woody scent with notes of Australian sandalwood, cardamom, and leather. A truly gender-neutral fragrance masterfully crafted.",
        price: 18999,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'cosmetics',
        badge: { text: "LUXURY", color: "bg-black" },
        rating: 5.0,
        date: "2026-02-06"
    },
    {
        id: 32,
        name: "Sky Blue Polo",
        description: "Classic sky blue polo shirt crafted from breathable piqué cotton. Features a tailored fit and ribbed collar for a casual yet refined look.",
        price: 1899,
        image: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'mens',
        rating: 4.5,
        date: "2026-01-20"
    },
    {
        id: 33,
        name: "Abstract Wrap Skirt",
        description: "Lightweight wrap skirt with a modern abstract print. The adjustable waist ensures a perfect fit, making it a versatile piece for day-to-night transitions.",
        price: 2699,
        image: "https://plus.unsplash.com/premium_photo-1673367751771-f13597abadf3?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'womens',
        rating: 4.3,
        date: "2026-02-02"
    },
    {
        id: 34,
        name: "Athletic Zip-Up Hoodie",
        description: "Engineered for movement, this moisture-wicking hoodie is perfect for early morning runs or post-gym recovery. Features discreet zip pockets.",
        price: 3299,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'mens',
        rating: 4.6,
        date: "2025-11-25"
    },
    {
        id: 35,
        name: "Tan Suede Loafers",
        description: "Handcrafted tan suede loafers with a comfortable padded footbed. A versatile choice that pairs perfectly with chinos or denim.",
        price: 4599,
        image: "https://images.unsplash.com/photo-1426649397221-b62c5a7824ee?q=80&w=1204&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'footwear',
        rating: 4.7,
        date: "2025-12-15"
    },
    {
        id: 36,
        name: "Quilted Crossbody Bag",
        description: "Compact and chic, this quilted crossbody bag features a gold chain strap and enough space for your essentials. A true style statement.",
        price: 3899,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        rating: 4.8,
        date: "2026-01-15"
    },
    {
        id: 37,
        name: "Indian Silk Saree",
        description: "Elegant Banarasi silk saree with intricate gold zari work. A traditional masterpiece that captures the essence of Indian luxury and heritage.",
        price: 12499,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'womens',
        rating: 4.9,
        date: "2026-02-04"
    },
    {
        id: 38,
        name: "Oversized Canvas Tote",
        description: "Heavy-duty canvas tote with reinforced leather handles. Perfect for beach days, shopping trips, or carrying your daily essentials in style.",
        price: 2199,
        image: "https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        rating: 4.5,
        date: "2026-01-10"
    },
    {
        id: 39,
        name: "Vintage Aviator Frames",
        description: "Classic aviator sunglasses with polarized gold lenses and a lightweight titanium frame. Timeless protection for your eyes.",
        price: 5999,
        image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'accessories',
        badge: { text: "ICONIC", color: "bg-black" },
        rating: 4.9,
        date: "2025-10-30"
    },
    {
        id: 40,
        name: "Pastel Mint Cardigan",
        description: "Soft mohair-blend cardigan in a soothing mint hue. Features slightly billowed sleeves and pearl-effect buttons.",
        price: 2899,
        image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'womens',
        rating: 4.7,
        date: "2026-02-05"
    },
    {
        id: 41,
        name: "Cognac Leather Belt",
        description: "Full-grain Italian leather belt in a rich cognac shade. Finished with a brushed silver buckle for a sophisticated touch.",
        price: 1899,
        image: "https://images.unsplash.com/photo-1664286074176-5206ee5dc878?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'accessories',
        rating: 4.6,
        date: "2025-12-05"
    },
    {
        id: 42,
        name: "Distressed Slim Jeans",
        description: "Slim-fit jeans with light distressing and a washed-out indigo finish. Features a hint of stretch for all-day comfort.",
        price: 3499,
        image: "https://images.unsplash.com/photo-1685435690165-97ba05cb8c1a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'mens',
        rating: 4.5,
        date: "2026-01-25"
    },
    {
        id: 43,
        name: "Velvet Ribbon Flats",
        description: "Elegant pointed-toe flats with a dainty velvet ribbon tie. A sophisticated and comfortable alternative to heels.",
        price: 2999,
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'footwear',
        rating: 4.4,
        date: "2026-01-30"
    },
    {
        id: 44,
        name: "Monochrome Mesh Runners",
        description: "Ultra-modern all-white sneakers with multi-textured mesh panels and a chunky responsive sole. The future of footwear.",
        price: 6499,
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        category: 'footwear',
        badge: { text: "LIMITED", color: "bg-black" },
        rating: 4.8,
        date: "2026-02-03"
    },
    {
        id: 45,
        name: "Hand-Printed Silk Saree",
        description: "A masterpiece of craftsmanship, this silk saree features a complex geometric pattern inspired by ancient architecture.",
        price: 2499,
        image: "https://images.unsplash.com/photo-1702628909127-b97cce5f7807?q=80&w=678&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'womens', // Fixed category to match enum
        rating: 4.7,
        date: "2026-01-18"
    },
    {
        id: 46,
        name: "High-Quality Soap",
        description: "Luxurious, dermatologically tested soap bar enriched with natural essential oils. Gentle on the skin and perfect for daily use.",
        price: 100,
        image: "https://plus.unsplash.com/premium_photo-1664544673662-e80e311da294?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        category: 'cosmetics',
        badge: { text: "VALUE", color: "bg-green-600" },
        rating: 4.9,
        date: "2026-02-07"
    }
];
