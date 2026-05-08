import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, Home as HomeIcon, ShoppingBag, FileText, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const Navbar = () => {
    const navigate = useNavigate();
    const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white shadow-md font-poppins">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                            <span className="text-white font-bold text-xl">S</span>
                        </div>
                        <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-secondary-light to-primary">
                            StyleZone
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        <Link to="/" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                            <HomeIcon size={18} />
                            <span>Home</span>
                        </Link>
                        <Link to="/products" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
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
                            <Link to="/subscriptions" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-1 transition-colors">
                                <FileText size={18} />
                                <span>My Plan</span>
                            </Link>
                        )}
                    </nav>

                    {/* Right side icons */}
                    <div className="flex items-center space-x-6">
                        {/* Cart */}
                        <div className="relative cursor-pointer hover:text-primary transition-colors">
                            <ShoppingCart className="text-gray-700 hover:text-primary" size={24} />
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
                        </div>

                        {/* Profile */}
                        {isAuthenticated ? (
                            <div className="relative group cursor-pointer">
                                <div className="flex items-center space-x-2">
                                    <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-white font-medium">
                                        {user?.email?.substring(0, 2).toUpperCase() || 'JD'}
                                    </div>
                                    <span className="hidden md:inline text-gray-700 font-medium">{user?.email || 'User'}</span>
                                    <ChevronDown size={14} className="text-gray-500" />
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
                            className="md:hidden text-gray-700"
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
                            <Link to="/products" className="text-gray-700 hover:text-primary font-medium flex items-center space-x-2">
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
