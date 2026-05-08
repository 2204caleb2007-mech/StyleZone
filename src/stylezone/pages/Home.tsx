import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { products as allProducts } from '../data/products';

const Home = () => {
    const navigate = useNavigate();
    const [featuredIndex, setFeaturedIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setFeaturedIndex((prev) => (prev + 3) % allProducts.length);
        }, 10000); // Change every 10 seconds

        return () => clearInterval(interval);
    }, []);

    // Ensure scroll is enabled when landing on home
    useEffect(() => {
        document.body.style.overflow = 'auto';
    }, []);

    const displayedProducts = [
        allProducts[featuredIndex % allProducts.length],
        allProducts[(featuredIndex + 1) % allProducts.length],
        allProducts[(featuredIndex + 2) % allProducts.length]
    ];

    const categories = [
        { name: "Men", id: 'mens', image: "https://plus.unsplash.com/premium_photo-1687294575545-44fcc8761b6b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Women", id: 'womens', image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
        { name: "Kids Wear", id: 'kids', image: "https://plus.unsplash.com/premium_photo-1675183689638-a68fe7048da9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Cosmetics", id: 'cosmetics', image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Footwear", id: 'footwear', image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
        { name: "Accessories", id: 'accessories', image: "https://images.unsplash.com/photo-1612902457652-33aff0a641fa?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
    ];

    const handleCategoryClick = (id: string) => {
        navigate(`/shop?category=${id}`);
    };

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />
            <Hero />

            {/* Categories Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto text-center mb-16">
                        <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase tracking-tighter">Shop By Category</h2>
                        <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
                        <p className="text-gray-500 text-lg italic">Curated collections for every style, every moment, and every unique identity.</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {categories.map((cat, idx) => (
                            <div key={idx} className="w-full sm:w-[calc(50%-1.5rem)] md:w-[calc(33.33%-1.5rem)] lg:w-[calc(16.666%-1.5rem)]">
                                <div
                                    onClick={() => handleCategoryClick(cat.id)}
                                    className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group cursor-pointer border border-gray-100 h-full"
                                >
                                    <div className="h-48 overflow-hidden relative">
                                        <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-6">
                                            <span className="text-white font-bold text-xs tracking-widest uppercase bg-primary px-4 py-1.5 rounded-full shadow-lg">Explore</span>
                                        </div>
                                    </div>
                                    <div className="p-4 text-center">
                                        <h3 className="text-sm font-bold text-gray-900 group-hover:text-primary transition-colors uppercase tracking-tight">{cat.name}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-4">
                        <div className="text-center md:text-left">
                            <h2 className="text-4xl font-black text-gray-900 mb-2 uppercase tracking-tighter">Trending Now</h2>
                            <p className="text-gray-500 text-lg">Our most loved pieces recently added to the collection.</p>
                        </div>
                        <button
                            onClick={() => navigate('/shop')}
                            className="bg-white border-2 border-primary text-primary font-bold px-8 py-3 rounded-xl hover:bg-primary hover:text-white transition-all duration-300 uppercase tracking-widest text-sm"
                        >
                            View All Products
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {displayedProducts.map(product => (
                            <div key={product.id} className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-light/20 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
                    <h2 className="text-3xl font-black mb-4 uppercase tracking-widest">Join the Club</h2>
                    <p className="text-gray-400 mb-8">Subscribe to receive updates, access to exclusive deals, and more.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <input type="email" placeholder="Enter your email" className="bg-white/10 border border-white/20 rounded-xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary min-w-[300px]" />
                        <button
                            onClick={() => {
                                // @ts-ignore
                                const isAuthenticated = localStorage.getItem('stylezone_auth') || false; // Simple check for now as we are outside context consumer or need to bring it in
                                if (!isAuthenticated) {
                                    navigate('/login');
                                } else {
                                    // Simulated email toast
                                    // In a real app, useToast hook would be better, but for quick inline:
                                    alert('Login successful! Check your email for confirmation.');
                                }
                            }}
                            className="bg-primary text-white font-black px-8 py-4 rounded-xl hover:bg-primary/90 transition-all uppercase tracking-widest">
                            Subscribe
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-black text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        <div className="col-span-1 md:col-span-2">
                            <h3 className="text-2xl font-black mb-6 uppercase tracking-tighter text-primary">StyleZone</h3>
                            <p className="text-gray-500 text-lg mb-8 max-w-lg leading-relaxed drop-shadow-md">
                                Premium luxury fashion and high-end accessories curated for your unique identity. Experience shopping redefined at the intersection of tech and style.
                            </p></div>
                        <div>
                            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="/" className="hover:text-primary transition-colors">Home</a></li>
                                <li><a href="/shop" className="hover:text-primary transition-colors">Shop</a></li>
                                <li><a href="/about" className="hover:text-primary transition-colors">About Us</a></li>
                                <li><a href="/contact" className="hover:text-primary transition-colors">Contact</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Support</h4>
                            <ul className="space-y-4 text-gray-400">
                                <li><a href="#" className="hover:text-primary transition-colors">Shipping Policy</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Returns & Exchanges</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
                        <p>© {new Date().getFullYear()} StyleZone. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
