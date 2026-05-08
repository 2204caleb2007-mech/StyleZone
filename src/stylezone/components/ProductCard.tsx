import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

export interface Product {
    id: string | number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    image: string;
    badge?: { text: string; color: string };
    rating: number;
}

const ProductCard = ({ product }: { product: Product }) => {
    return (
        <Link to={`/product/${product.id}`} className="block h-full">
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-poppins group border border-gray-100 h-full flex flex-col">
                <div className="relative overflow-hidden h-64 shrink-0">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    {product.badge && (
                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase text-white bg-black/30 backdrop-blur-md border border-white/10 z-10">
                            {product.badge.text}
                        </span>
                    )}
                    <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full text-primary shadow-lg translate-y-20 group-hover:translate-y-0 transition-transform duration-300 hover:bg-primary hover:text-white">
                        <ShoppingCart size={20} />
                    </button>
                </div>

                <div className="p-6 flex flex-col flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-gray-800 line-clamp-1">{product.name}</h3>
                        <div className="text-right">
                            <span className="text-xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
                            {product.originalPrice && (
                                <span className="block text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString()}</span>
                            )}
                        </div>
                    </div>

                    <p className="text-gray-600 mb-4 text-sm line-clamp-2 flex-1">{product.description}</p>

                    <div className="flex justify-between items-center mt-auto">
                        <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg group-hover:bg-primary group-hover:text-white transition duration-300 text-sm font-medium flex items-center gap-2">
                            Add to Cart
                        </div>
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
