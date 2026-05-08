
import { useNavigate, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function FloatingHomeButton() {
    const navigate = useNavigate();
    const location = useLocation();

    if (location.pathname === '/') return null;

    return (
        <button
            onClick={() => navigate('/')}
            className="fixed bottom-10 right-10 z-[100] w-16 h-16 rounded-full bg-primary flex items-center justify-center shadow-[0_10px_30px_rgba(74,28,159,0.5)] hover:shadow-[0_15px_40px_rgba(74,28,159,0.7)] transition-all hover:scale-105 group animate-slow-bounce border-2 border-white/20"
        >
            <Home className="text-white w-7 h-7" />
        </button>
    );
}
