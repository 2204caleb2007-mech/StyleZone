import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../store/features/auth/authSlice';
import { ShoppingBag, CreditCard, Users, PieChart, LogOut } from 'lucide-react';

const Sidebar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <div className="w-64 bg-white shadow-lg h-full flex flex-col">
            <div className="p-6 border-b">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-secondary-light to-primary bg-clip-text text-transparent">
                    StyleZone
                </h1>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <Link to="/dashboard" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg hover:text-primary transition-colors">
                    <PieChart size={20} />
                    <span>Dashboard</span>
                </Link>
                <Link to="/products" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg hover:text-primary transition-colors">
                    <ShoppingBag size={20} />
                    <span>Products</span>
                </Link>
                <Link to="/subscriptions" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg hover:text-primary transition-colors">
                    <CreditCard size={20} />
                    <span>Subscriptions</span>
                </Link>
                <Link to="/customers" className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-gray-50 rounded-lg hover:text-primary transition-colors">
                    <Users size={20} />
                    <span>Customers</span>
                </Link>
            </nav>

            <div className="p-4 border-t">
                <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 px-4 py-3 w-full text-left text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
