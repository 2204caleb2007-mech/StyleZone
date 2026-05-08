import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setCredentials } from '../store/features/auth/authSlice';
import { useLoginMutation } from '../services/authApi';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showAdminModal, setShowAdminModal] = useState(false);
    const [adminEmail, setAdminEmail] = useState('');
    const [adminPassword, setAdminPassword] = useState('');
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [login, { isLoading, error }] = useLoginMutation();
    const [adminLogin, { isLoading: adminLoading, error: adminError }] = useLoginMutation();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userData = await login({ email: email.trim(), password }).unwrap();
            dispatch(setCredentials({
                user: userData.user,
                token: userData.token
            }));

            // Navigate based on role
            if (userData.user.role === 'admin' || userData.user.role === 'staff') {
                navigate('/dashboard');
            } else {
                navigate('/');
            }
        } catch (err) {
            console.error('Failed to login:', err);
        }
    };

    const handleAdminSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const userData = await adminLogin({ email: adminEmail.trim(), password: adminPassword }).unwrap();

            // Check if user is actually admin/staff
            if (userData.user.role !== 'admin' && userData.user.role !== 'staff') {
                alert('Access denied. Admin credentials required.');
                return;
            }

            dispatch(setCredentials({
                user: userData.user,
                token: userData.token
            }));
            setShowAdminModal(false);
            navigate('/dashboard');
        } catch (err) {
            console.error('Failed to login as admin:', err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 font-poppins">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md relative">
                {/* Logo */}
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-secondary-light to-primary flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">S</span>
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-secondary-light to-primary bg-clip-text text-transparent">Welcome to StyleZone</h2>
                <p className="text-center text-gray-600 mb-6">Sign in to continue shopping</p>

                {error && (
                    <p className="text-red-500 text-center mb-4 bg-red-50 p-3 rounded-lg">
                        {(error as any)?.data?.message || 'Invalid email or password'}
                    </p>
                )}
                {adminError && (
                    <p className="text-red-500 text-center mb-4 bg-red-50 p-3 rounded-lg">
                        {(adminError as any)?.data?.message || 'Invalid admin credentials'}
                    </p>
                )}
                {isLoading && <p className="text-primary text-center mb-4">Logging in...</p>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="your@email.com"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input
                            type="password"
                            className="input-field"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="w-full btn-primary py-3 text-lg font-semibold" disabled={isLoading}>
                        Sign In
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don't have an account? <Link to="/register" className="text-primary hover:underline font-semibold">Sign up</Link>
                </p>

                {/* Admin Login Link */}
                <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-center text-sm text-gray-600">
                        Are you an admin? <button
                            onClick={() => setShowAdminModal(true)}
                            className="text-primary hover:underline font-semibold focus:outline-none"
                        >
                            Login here
                        </button>
                    </p>
                </div>
            </div>

            {/* Admin Login Modal */}
            {showAdminModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 relative animate-fade-in">
                        {/* Close button */}
                        <button
                            onClick={() => setShowAdminModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl font-bold"
                        >
                            ×
                        </button>

                        {/* Admin Badge */}
                        <div className="flex justify-center mb-6">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                🔐 ADMIN ACCESS
                            </div>
                        </div>

                        <h2 className="text-2xl font-bold text-center mb-2 text-gray-800">Admin Login</h2>
                        <p className="text-center text-gray-600 mb-6">Enter your admin credentials</p>

                        {adminError && <p className="text-red-500 text-center mb-4 bg-red-50 p-3 rounded-lg">Invalid admin credentials</p>}
                        {adminLoading && <p className="text-primary text-center mb-4">Authenticating...</p>}

                        <form onSubmit={handleAdminSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Admin Email</label>
                                <input
                                    type="email"
                                    className="input-field"
                                    value={adminEmail}
                                    onChange={(e) => setAdminEmail(e.target.value)}
                                    required
                                    placeholder="admin@stylezone.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Admin Password</label>
                                <input
                                    type="password"
                                    className="input-field"
                                    value={adminPassword}
                                    onChange={(e) => setAdminPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                                disabled={adminLoading}
                            >
                                Admin Sign In
                            </button>
                        </form>

                        <button
                            onClick={() => setShowAdminModal(false)}
                            className="mt-4 w-full text-gray-600 hover:text-gray-800 text-sm font-medium"
                        >
                            Back to Customer Login
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.2s ease-out;
                }
            `}</style>
        </div>
    );
};

export default Login;
