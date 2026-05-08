import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const featuredProducts = [
        {
            id: 1,
            name: "Urban Winter Jacket",
            description: "Waterproof winter jacket with thermal lining. Perfect for cold weather.",
            price: 89.99,
            originalPrice: 129.99,
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            badge: { text: "SALE", color: "bg-red-500" },
            rating: 4.5
        },
        {
            id: 2,
            name: "Designer Leather Handbag",
            description: "Genuine leather handbag with multiple compartments and adjustable strap.",
            price: 149.99,
            image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            badge: { text: "NEW", color: "bg-green-500" },
            rating: 5
        },
        {
            id: 3,
            name: "Pro Running Shoes",
            description: "Lightweight running shoes with advanced cushioning technology.",
            price: 119.99,
            image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            rating: 4
        }
    ];

    const categories = [
        { name: "Men's Fashion", image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Women's Fashion", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Accessories", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
    ];

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />
            <Hero />

            {/* Categories Section */}
            <section className="py-16">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Shop By Category</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {categories.map((cat, idx) => (
                            <div key={idx} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group cursor-pointer">
                                <div className="h-48 overflow-hidden">
                                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-500 group-hover:scale-110" />
                                </div>
                                <div className="p-6 text-center">
                                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors">{cat.name}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Featured Products</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-white py-12">
                <div className="container mx-auto px-4 text-center">
                    <p className="mb-4">© 2026 StyleZone. All rights reserved.</p>
                    <div className="flex justify-center space-x-6 text-gray-400">
                        <a href="#" className="hover:text-white">Privacy Policy</a>
                        <a href="#" className="hover:text-white">Terms of Service</a>
                        <a href="#" className="hover:text-white">Contact Us</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
