import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { ShoppingBag, Lock, Mail, Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const { login, isLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email.trim(), password);
      toast({
        title: 'Welcome back!',
        description: 'Successfully signed in to StyleZone.',
      });
      navigate('/');
    } catch (err: any) {
      const message = err.response?.data?.message || 'Invalid email or password. Please try again.';
      toast({
        title: 'Login failed',
        description: message,
        variant: 'destructive',
      });
    }
  };

  const handleAdminSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // In a real app, this would be a specific admin login call
      await login(adminEmail.trim(), adminPassword);

      // The AuthContext might need to check role after login
      // For now, we'll assume it works and redirects to dashboard if it's an admin
      toast({
        title: 'Admin Access Granted',
        description: 'Welcome to the StyleZone Dashboard.',
      });
      setShowAdminModal(false);
      navigate('/dashboard');
    } catch (err: any) {
      const message = err.response?.data?.message || 'Invalid admin credentials.';
      toast({
        title: 'Admin login failed',
        description: message,
        variant: 'destructive',
      });
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-white to-pink-50 font-poppins p-4"
      onClick={(e) => {
        // If the user clicks on the background (not the modal), go back
        if (e.target === e.currentTarget) {
          navigate('/');
        }
      }}
    >
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md relative border border-purple-100 animate-in zoom-in-95">
        {/* Brand Logo */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center shadow-lg transform rotate-12 hover:rotate-0 transition-transform duration-300">
            <ShoppingBag className="text-white w-10 h-10 -rotate-12 group-hover:rotate-0" />
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">StyleZone</h2>
          <p className="text-gray-500 mt-2">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-2">
              <Mail size={16} className="text-primary" /> Email Address
            </label>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@example.com"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between ml-1">
              <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Lock size={16} className="text-primary" /> Password
              </label>
              <Link to="/forgot-password" className="text-xs text-primary hover:underline">Forgot?</Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            disabled={isLoading}
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <>Sign In <ArrowRight size={20} /></>}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <p className="text-sm text-gray-600">
            Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline">Sign up now</Link>
          </p>

          <div className="pt-6 border-t border-gray-100">
            <button
              onClick={() => setShowAdminModal(true)}
              className="text-xs font-bold text-gray-400 hover:text-primary transition-colors flex items-center justify-center gap-1 mx-auto"
            >
              <Lock size={12} /> ARE YOU AN ADMIN? LOGIN HERE
            </button>
          </div>
        </div>
      </div>

      {showAdminModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200 font-poppins">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-in zoom-in-95 duration-200 border border-purple-100">
            <button
              onClick={() => setShowAdminModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowRight className="rotate-180" size={24} />
            </button>

            <div className="flex justify-center mb-6">
              <div className="bg-purple-100 text-[#764ba2] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 border border-purple-200">
                <Lock size={12} /> Internal Admin Access
              </div>
            </div>

            <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent">Admin Portal</h2>
            <p className="text-center text-gray-500 mb-8 text-sm">Authorized personnel only</p>

            <form onSubmit={handleAdminSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 ml-1">Admin Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    required
                    placeholder="admin@stylezone.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700 ml-1">Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="animate-spin" /> : <>Authenticate System <ArrowRight size={20} /></>}
              </button>
            </form>

            <button
              onClick={() => setShowAdminModal(false)}
              className="mt-6 w-full text-gray-400 hover:text-primary text-xs font-bold uppercase tracking-widest transition-colors"
            >
              Cancel and Return to StyleZone
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
