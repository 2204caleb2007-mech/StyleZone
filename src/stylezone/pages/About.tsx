
import Navbar from '../components/Navbar';

export default function About() {
    return (
        <div className="font-poppins bg-white min-h-screen">
            <Navbar />
            <div className="container mx-auto px-4 py-20 relative">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest mb-4 inline-block">Our Story</span>
                        <h1 className="text-6xl font-black text-gray-900 mb-6 uppercase tracking-tighter">About Us</h1>
                        <div className="w-24 h-1 bg-primary rounded-full mx-auto"></div>
                    </div>

                    <div className="space-y-8 text-xl text-gray-600 leading-relaxed font-light text-center max-w-3xl mx-auto">
                        <p>
                            Welcome to <span className="font-bold text-primary">StyleZone</span>, where fashion meets technology.
                        </p>
                        <p>
                            Born from a desire to redefine the modern shopping experience, StyleZone is more than just a store—it's a curated universe of premium lifestyle products designed for the bold, the creative, and the unique.
                        </p>
                        <p>
                            We believe that style is a form of self-expression that shouldn't be limited by boundaries. That's why we scour the globe to bring you the most innovative designs, sustainable materials, and cutting-edge aesthetics.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
                        <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight text-gray-900">Our Mission</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">To empower individuals to express their authentic selves through a seamless, inspiring, and personalized digital commerce experience.</p>
                        </div>
                        <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight text-gray-900">Our Vision</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">To become the global destination for trendsetters who value quality, innovation, and sustainable luxury in equal measure.</p>
                        </div>
                        <div className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 text-center hover:shadow-lg transition-all transform hover:-translate-y-1">
                            <h3 className="text-2xl font-black mb-4 uppercase tracking-tight text-gray-900">Our Promise</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">Uncompromising quality, exceptional service, and a zero-tolerance policy for anything less than extraordinary.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
