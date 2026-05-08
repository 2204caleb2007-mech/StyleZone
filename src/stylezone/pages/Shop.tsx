import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products as allProducts } from '../data/products';

const Shop = () => {
    const [searchParams] = useSearchParams();
    const initialCategory = searchParams.get('category') || 'all';

    const [products, setProducts] = useState(allProducts);
    const [filterCategory, setFilterCategory] = useState(initialCategory);
    const [sortBy, setSortBy] = useState('newest');
    const [searchTerm, setSearchTerm] = useState('');
    const [priceRange, setPriceRange] = useState({ min: 0, max: 50000 });

    useEffect(() => {
        let filtered = [...allProducts];

        // Apply Category Filter
        if (filterCategory !== 'all') {
            filtered = filtered.filter(p => p.category === filterCategory);
        }

        // Apply Search Filter
        if (searchTerm) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                p.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Apply Price Filter
        filtered = filtered.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

        // Apply Sorting
        filtered.sort((a, b) => {
            if (sortBy === 'newest') return new Date(b.date).getTime() - new Date(a.date).getTime();
            if (sortBy === 'oldest') return new Date(a.date).getTime() - new Date(b.date).getTime();
            if (sortBy === 'lowToHigh') return a.price - b.price;
            if (sortBy === 'highToLow') return b.price - a.price;
            return 0;
        });

        setProducts(filtered);
    }, [filterCategory, searchTerm, priceRange, sortBy]);

    // Update filter if URL param changes and handle scroll
    useEffect(() => {
        const cat = searchParams.get('category');
        if (cat) setFilterCategory(cat);
        window.scrollTo(0, 0);
    }, [searchParams]);

    const categories = [
        { id: 'all', label: 'All Products' },
        { id: 'mens', label: 'Men' },
        { id: 'womens', label: 'Women' },
        { id: 'kids', label: 'Kids Wear' },
        { id: 'cosmetics', label: 'Cosmetics' },
        { id: 'footwear', label: 'Footwear' },
        { id: 'accessories', label: 'Accessories' }
    ];

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar */}
                    <aside className="lg:w-1/4 w-full">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 sticky top-28">
                            {/* Category Section */}
                            <div className="mb-10">
                                <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6">Category</h3>
                                <div className="max-h-[250px] overflow-y-auto flex flex-col gap-3 pr-2 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
                                    {categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => setFilterCategory(cat.id)}
                                            className={`text-left px-4 py-3 rounded-xl text-sm font-bold transition-all flex items-center justify-between group flex-shrink-0 ${filterCategory === cat.id
                                                ? 'bg-primary text-white shadow-lg'
                                                : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                        >
                                            <span>{cat.label}</span>
                                            {filterCategory === cat.id && (
                                                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Price Range Section */}
                            <div>
                                <h3 className="text-sm font-black uppercase tracking-widest text-gray-400 mb-6">Price Range</h3>
                                <div className="space-y-6">
                                    <div className="flex gap-4">
                                        <div className="flex-1">
                                            <label className="text-[10px] font-black uppercase text-gray-400 block mb-1">Min (₹)</label>
                                            <input
                                                type="number"
                                                value={priceRange.min}
                                                onChange={(e) => setPriceRange({ ...priceRange, min: parseInt(e.target.value) || 0 })}
                                                className="w-full bg-gray-50 border-none rounded-lg p-3 text-sm font-bold focus:ring-2 focus:ring-primary"
                                            />
                                        </div>
                                        <div className="flex-1">
                                            <label className="text-[10px] font-black uppercase text-gray-400 block mb-1">Max (₹)</label>
                                            <input
                                                type="number"
                                                value={priceRange.max}
                                                onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) || 0 })}
                                                className="w-full bg-gray-50 border-none rounded-lg p-3 text-sm font-bold focus:ring-2 focus:ring-primary"
                                            />
                                        </div>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="50000"
                                        step="100"
                                        value={priceRange.max}
                                        onChange={(e) => setPriceRange({ ...priceRange, max: parseInt(e.target.value) })}
                                        className="w-full accent-primary"
                                    />
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="lg:w-3/4 w-full">
                        {/* Title Section */}
                        <div className="mb-10">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-gray-400 mb-2">
                                <span>All Products</span>
                                <span>/</span>
                                <span className="text-primary">{categories.find(c => c.id === filterCategory)?.label}</span>
                            </div>
                            <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tighter">Collections</h1>
                        </div>

                        {/* Search and Sort Section */}
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                            <div className="relative w-full md:max-w-md">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-white border border-gray-100 rounded-2xl px-6 py-4 pl-14 text-sm font-bold shadow-sm focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all"
                                />
                                <svg className="w-6 h-6 absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>

                            <div className="flex items-center gap-3 w-full md:w-auto">
                                <span className="text-sm font-black uppercase tracking-widest text-gray-400 whitespace-nowrap">Sort By Style:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="bg-white border-none text-sm font-black rounded-2xl px-6 py-4 text-gray-700 shadow-sm focus:ring-4 focus:ring-primary/10 transition-all min-w-[200px]"
                                >
                                    <option value="newest">New Arrivals</option>
                                    <option value="oldest">Classic Styles</option>
                                    <option value="lowToHigh">Price: Low to High</option>
                                    <option value="highToLow">Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Products Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {products.map((product) => (
                                <div key={product.id} className="animate-in fade-in slide-in-from-bottom-6 duration-700">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>

                        {/* Empty State */}
                        {products.length === 0 && (
                            <div className="text-center py-40 bg-white rounded-[40px] shadow-sm border border-dashed border-gray-200">
                                <div className="mb-6 inline-flex items-center justify-center w-24 h-24 rounded-full bg-gray-50 text-gray-300">
                                    <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                </div>
                                <h3 className="text-2xl font-black text-gray-900 mb-2 uppercase tracking-tighter">No styles found</h3>
                                <p className="text-gray-500 max-w-xs mx-auto mb-10">We couldn't find any products matching your current filters. Try resetting them!</p>
                                <button
                                    onClick={() => {
                                        setFilterCategory('all');
                                        setSearchTerm('');
                                        setPriceRange({ min: 0, max: 10000 });
                                    }}
                                    className="bg-primary text-white font-black px-10 py-4 rounded-2xl hover:shadow-2xl hover:shadow-primary/20 transition-all transform hover:-translate-y-1 uppercase tracking-widest text-xs"
                                >
                                    Reset Filters
                                </button>
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default Shop;
