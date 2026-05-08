import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import Navbar from '../components/Navbar';
import { Minus, Plus, ShoppingCart, ShieldCheck, RefreshCcw, Truck, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { ProductReviews } from '../components/ProductReviews';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const product = products.find(p => p.id === Number(id));

    const [selectedImage, setSelectedImage] = useState(product?.image || '');
    const [quantity, setQuantity] = useState(1);
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'six_months' | 'yearly'>('monthly');

    useEffect(() => {
        if (product) setSelectedImage(product.image);
        window.scrollTo(0, 0);
    }, [id, product]);

    if (!product) return <div>Product not found</div>;

    // Gallery images (mocked using similar unsplash images if we only have one)
    const gallery = [
        product.image,
        product.image + "&blur=2", // Mocking secondary images
        product.image + "&grayscale"
    ];

    const billingOptions = [
        { id: 'monthly', name: 'Standard Purchase', price: product.price, perMonth: product.price, discount: null, label: 'One-time' },
        { id: 'six_months', name: 'Semi-Annual Subscription', price: Math.floor(product.price * 0.85), perMonth: Math.floor(product.price * 0.85), discount: '15% OFF', label: 'Save 15%' },
        { id: 'yearly', name: 'Annual Subscription', price: Math.floor(product.price * 0.70), perMonth: Math.floor(product.price * 0.70), discount: '30% OFF', label: 'Save 30%' }
    ];

    const currentOption = billingOptions.find(o => o.id === billingCycle)!;

    const handleAddToCart = () => {
        addToCart({
            id: `${product.id}-${billingCycle}`,
            name: product.name,
            price: currentOption.price,
            image: product.image,
            quantity: quantity,
            billingCycle: billingCycle,
            category: product.category
        });
        navigate('/cart');
    };

    return (
        <div className="font-poppins bg-white min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 mb-12">
                    <Link to="/shop" className="hover:text-primary transition-colors">All Products</Link>
                    <span>/</span>
                    <Link to={`/shop?category=${product.category}`} className="hover:text-primary transition-colors capitalize">{product.category}</Link>
                    <span>/</span>
                    <span className="text-gray-900">{product.name}</span>
                </nav>

                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Left: Gallery */}
                    <div className="lg:w-1/2 flex gap-6">
                        <div className="flex flex-col gap-4">
                            {gallery.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === img ? 'border-primary shadow-lg' : 'border-gray-100 hover:border-gray-300'}`}
                                >
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                        <div className="flex-1 bg-gray-50 rounded-[40px] overflow-hidden shadow-2xl h-[600px]">
                            <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Right: Info */}
                    <div className="lg:w-1/2 space-y-10">
                        <div>
                            <div className="flex items-center gap-4 mb-4">
                                <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest">
                                    {product.category}
                                </span>
                                <div className="flex text-yellow-500">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                                    ))}
                                </div>
                            </div>
                            <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter mb-4 leading-none">{product.name}</h1>
                            {product.date && (
                                <div className="mb-4 inline-flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg text-xs font-bold text-gray-600 uppercase tracking-widest">
                                    <span>Released: {new Date(product.date).toLocaleDateString()}</span>
                                </div>
                            )}
                            <p className="text-gray-500 text-lg leading-relaxed max-w-xl">{product.description}</p>
                        </div>

                        {/* Pricing Tiers */}
                        <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100">
                            <div className="flex justify-between items-end mb-6">
                                <h3 className="text-xs font-black uppercase tracking-widest text-gray-400">Subscription Options</h3>
                                <span className="text-xs font-bold text-primary">Member Price: ₹{Math.floor(product.price * 0.70).toLocaleString()} - ₹{product.price.toLocaleString()}</span>
                            </div>
                            <div className="space-y-4">
                                {billingOptions.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => setBillingCycle(option.id as any)}
                                        className={`w-full flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${billingCycle === option.id
                                            ? 'bg-white border-primary shadow-xl ring-4 ring-primary/5'
                                            : 'bg-transparent border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${billingCycle === option.id ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                                                {billingCycle === option.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                            </div>
                                            <div className="text-left">
                                                <p className="font-black text-gray-900">{option.name}</p>
                                                <p className="text-xs text-gray-500">{(option as any).label}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-black text-primary">₹{option.price.toLocaleString()}</p>
                                            {option.discount && <span className="bg-green-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">{option.discount}</span>}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Variants & Actions */}
                        <div className="flex flex-col sm:flex-row gap-6 items-center">
                            <div className="flex items-center bg-gray-100 rounded-2xl p-2 h-16 w-full sm:w-auto">
                                <button onClick={() => quantity > 1 && setQuantity(quantity - 1)} className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"><Minus size={18} /></button>
                                <span className="w-12 text-center font-black text-lg">{quantity}</span>
                                <button onClick={() => setQuantity(quantity + 1)} className="w-12 h-12 flex items-center justify-center text-gray-500 hover:text-primary transition-colors"><Plus size={18} /></button>
                            </div>
                            <button
                                onClick={handleAddToCart}
                                className="flex-1 bg-primary text-white h-16 rounded-2xl font-black uppercase tracking-widest shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 w-full"
                            >
                                <ShoppingCart size={20} />
                                Add to Cart — ₹{(currentOption.price * quantity).toLocaleString()}
                            </button>
                        </div>

                        {/* Policies */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary shadow-sm"><ShieldCheck size={20} /></div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">Guarantee</p>
                                    <p className="text-sm font-bold text-gray-900">30 Day Returns</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary shadow-sm"><RefreshCcw size={20} /></div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">Exchange</p>
                                    <p className="text-sm font-bold text-gray-900">Easy Transfers</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-primary shadow-sm"><Truck size={20} /></div>
                                <div>
                                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest leading-none mb-1">Shipping</p>
                                    <p className="text-sm font-bold text-gray-900">2-3 Business Days</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ProductReviews productId={product.id} />
        </div>
    );
};

export default ProductDetails;
