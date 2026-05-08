import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { useGetAllProductsQuery } from '../services/productApi';

const Products = () => {
    const { data: products, isLoading, error } = useGetAllProductsQuery();

    if (isLoading) {
        return (
            <div className="font-poppins min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (error) {
        return <div className="text-center py-20 text-red-500">Error loading products.</div>;
    }

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">All Products</h1>
                    <div className="flex space-x-4">
                        {/* Filter/Sort placeholders */}
                        <select className="border rounded-lg px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary">
                            <option>Sort by: Newest</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products?.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={{
                                id: product.id,
                                name: product.name,
                                description: product.description || '',
                                price: Number(product.sales_price),
                                image: product.image_url || 'https://via.placeholder.com/300',
                                rating: 4.5
                            }}
                        />
                    ))}
                </div>

                {products?.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                        <p className="text-gray-500 text-lg">No products found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
