
import Navbar from '../components/Navbar';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />
            <div className="container mx-auto px-4 py-20">
                <h1 className="text-5xl font-black text-gray-900 mb-16 uppercase tracking-tighter text-center">Contact Us</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Get in Touch</h2>
                        <p className="text-gray-500 text-lg">Have a question or just want to say hello? We'd love to hear from you.</p>

                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase text-gray-400 tracking-widest mb-1">Email</p>
                                    <p className="text-lg font-bold text-gray-900">hello@stylezone.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase text-gray-400 tracking-widest mb-1">Phone</p>
                                    <p className="text-lg font-bold text-gray-900">+1 (555) 123-4567</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <p className="text-xs font-black uppercase text-gray-400 tracking-widest mb-1">Headquarters</p>
                                    <p className="text-lg font-bold text-gray-900">123 Fashion Blvd, Design District, NY</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 rounded-[40px] shadow-lg border border-gray-100">
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">First Name</label>
                                    <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="Jane" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-gray-400">Last Name</label>
                                    <input type="text" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="Doe" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Email</label>
                                <input type="email" className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="jane@example.com" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-gray-400">Message</label>
                                <textarea rows={4} className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm font-bold focus:ring-2 focus:ring-primary" placeholder="How can we help you?"></textarea>
                            </div>

                            <button className="w-full bg-primary text-white h-14 rounded-xl font-black uppercase tracking-widest hover:bg-primary/90 transition-all flex items-center justify-center gap-2">
                                Send Message <Send size={16} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
