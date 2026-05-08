import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="bg-gradient-to-r from-secondary-light to-primary text-white font-poppins">
            <div className="container mx-auto px-4 py-16 md:py-24">
                <div className="flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 mb-10 md:mb-0">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in-up">Discover Your Style</h2>
                        <p className="text-xl mb-8 opacity-90 animate-fade-in-up delay-100">Premium quality fashion and accessories delivered to your doorstep. Experience shopping redefined.</p>
                        <Link to="/products" className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 transition duration-300 transform hover:scale-105 animate-fade-in-up delay-200">
                            Shop Now <span className="ml-2">→</span>
                        </Link>
                    </div>
                    <div className="md:w-1/2 flex justify-center animate-fade-in delay-300">
                        <div className="relative">
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-white opacity-20 absolute top-0 -left-4 animate-pulse"></div>
                            <img
                                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
                                alt="Fashion Model"
                                className="relative w-56 h-56 md:w-72 md:h-72 object-cover rounded-full border-8 border-white shadow-2xl z-10"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
