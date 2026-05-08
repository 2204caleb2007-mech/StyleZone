import { Link } from 'react-router-dom';
import ColorBends from './ColorBends';

const Hero = () => {
    return (
        <section className="relative h-screen flex items-center overflow-hidden font-poppins bg-[#1a1c2c]">
            {/* Background Layer */}
            <div className="absolute inset-0 z-0">
                <ColorBends
                    colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
                    rotation={0}
                    speed={0.2}
                    scale={1}
                    frequency={1}
                    warpStrength={1}
                    mouseInfluence={1}
                    parallax={0.5}
                    noise={0.1}
                    transparent
                    autoRotate={0}
                    color="#7316d0"
                />
            </div>

            {/* Content Layer */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-3/5 mb-10 md:mb-0 text-white">
                        <h2 className="text-5xl md:text-7xl font-black mb-6 animate-fade-in-up drop-shadow-xl uppercase tracking-tighter">
                            Discover Your <br />
                            <span className="text-white/80">Style Zone</span>
                        </h2>
                        <p className="text-xl md:text-2xl mb-10 opacity-90 animate-fade-in-up delay-100 max-w-xl font-medium leading-relaxed">
                            Premium luxury fashion and high-end accessories curated for your unique identity. Experience shopping redefined at the intersection of tech and style.
                        </p>
                        <div className="flex flex-wrap gap-4 animate-fade-in-up delay-200">
                            <Link to="/shop" className="inline-block bg-stylezone-primary text-white font-black px-10 py-4 rounded-xl shadow-2xl hover:bg-stylezone-primary/90 transition duration-300 transform hover:scale-105 uppercase tracking-widest text-sm border border-stylezone-primary/20">
                                Shop Collection <span className="ml-2">→</span>
                            </Link>
                            <Link to="/signup" className="inline-block bg-white/10 border-2 border-white/20 text-white font-black px-10 py-4 rounded-xl backdrop-blur-md hover:bg-white/20 transition duration-300 transform hover:scale-105 uppercase tracking-widest text-sm">
                                Join Membership
                            </Link>
                        </div>
                    </div>

                    <div className="md:w-2/5 flex justify-center animate-fade-in delay-300">
                        <div className="relative group">
                            {/* Decorative element */}
                            <div className="absolute -inset-4 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500 animate-pulse"></div>

                            <img
                                src="https://images.unsplash.com/photo-1631041556964-57f2686f1113?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                                alt="Fashion Model"
                                className="relative w-64 h-64 md:w-96 md:h-96 object-cover rounded-3xl border-4 border-white/10 shadow-2xl z-10 transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Floating tag */}
                            <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-2xl z-20 animate-slow-bounce">
                                <p className="text-[#764ba2] font-black text-xs uppercase tracking-widest">New Arrival</p>
                                <p className="text-gray-900 font-bold">Summer '26</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Gradient overlay for better text readability and transition to next section */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent z-5" />
        </section>
    );
};

export default Hero;
