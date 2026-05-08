import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Home as HomeIcon, ShoppingBag, FileText, ChevronDown, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/stylezone/contexts/CartContext';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated, logout } = useAuth();
    const { cartCount } = useCart();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50 font-poppins transition-all duration-300">
            <div className="container mx-auto px-4 py-4">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-3 group">
                        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
                            <ShoppingBag className="text-white h-6 w-6" />
                        </div>
                        <h1 className="text-2xl font-black text-primary tracking-tighter">
                            StyleZone
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                            <HomeIcon size={18} />
                            <span>Home</span>
                        </Link>
                        <Link to="/shop" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                            <ShoppingBag size={18} />
                            <span>Shop</span>
                        </Link>
                        {isAuthenticated && (
                            <Link to="/dashboard" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                                <User size={18} />
                                <span>Account</span>
                            </Link>
                        )}
                        {isAuthenticated && (
                            <Link to="/my-subscriptions" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                                <FileText size={18} />
                                <span>My Plan</span>
                            </Link>
                        )}
                    </nav>

                    {/* Right side icons */}
                    <div className="flex items-center space-x-6">
                        {/* Cart */}
                        <div className="relative cursor-pointer hover:text-primary transition-colors" onClick={() => navigate('/cart')}>
                            <ShoppingCart className="text-gray-700 hover:text-primary" size={24} />
                            {cartCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-black rounded-full w-5 h-5 flex items-center justify-center animate-in zoom-in">
                                    {cartCount}
                                </span>
                            )}
                        </div>

                        {/* Profile */}
                        {isAuthenticated ? (
                            <div className="relative group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white font-bold shadow-sm">
                                        {user?.email?.substring(0, 1).toUpperCase() || 'U'}
                                    </div>
                                    <span className="hidden md:inline text-gray-700 font-bold">{user?.email?.split('@')[0] || 'User'}</span>
                                    <ChevronDown size={14} className="text-gray-500" />
                                </div>
                                <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-2xl shadow-2xl py-3 invisible group-hover:visible z-50 animate-in fade-in slide-in-from-top-2 duration-300">
                                    <div className="px-5 py-3 border-b border-gray-50 mb-2">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Manage Account</p>
                                    </div>
                                    <Link to="/profile" className="flex items-center gap-3 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-primary transition-all">
                                        <User size={16} />
                                        User Details
                                    </Link>
                                    <Link to="/my-orders" className="flex items-center gap-3 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-primary transition-all">
                                        <ShoppingBag size={16} />
                                        My Orders
                                    </Link>
                                    {user?.role === 'admin' && (
                                        <Link to="/dashboard" className="flex items-center gap-3 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:text-primary transition-all">
                                            <FileText size={16} />
                                            Admin Panel
                                        </Link>
                                    )}
                                    <div className="mt-2 pt-2 border-t border-gray-50">
                                        <button onClick={logout} className="w-full flex items-center gap-3 px-5 py-3 text-sm font-bold text-red-600 hover:bg-red-50 transition-all">
                                            <ChevronDown size={16} className="rotate-90" />
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={() => navigate('/login')}
                                className="hidden md:block px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 font-medium"
                            >
                                Sign In
                            </button>
                        )}



                        {/* Mobile menu button */}
                        <button
                            className="md:hidden text-gray-700 dark:text-gray-200"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <Menu size={24} />
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMobileMenuOpen && (
                    <div className="md:hidden mt-4 pb-2 border-t pt-4 animate-fade-in">
                        <div className="flex flex-col space-y-4">
                            <Link to="/" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-2">
                                <HomeIcon size={20} />
                                <span>Home</span>
                            </Link>
                            <Link to="/shop" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-2">
                                <ShoppingBag size={20} />
                                <span>Shop</span>
                            </Link>
                            {!isAuthenticated && (
                                <Link to="/login" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-2">
                                    <User size={20} />
                                    <span>Sign In</span>
                                </Link>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Navbar;
