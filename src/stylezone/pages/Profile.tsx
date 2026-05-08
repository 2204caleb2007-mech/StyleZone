import React from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '@/contexts/AuthContext';
import { Link } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Edit3, Shield, CreditCard, Bell } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-5xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar */}
                        <aside className="lg:w-1/3">
                            <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 mb-6">
                                <div className="flex flex-col items-center text-center mb-8">
                                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white text-3xl font-black mb-4 shadow-lg">
                                        {user?.name?.substring(0, 1).toUpperCase() || 'U'}
                                    </div>
                                    <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter">{user?.name}</h2>
                                    <p className="text-sm text-gray-400 font-bold uppercase tracking-widest mt-1">{user?.role} Member</p>
                                </div>

                                <nav className="space-y-2">
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/5 text-primary font-black uppercase tracking-widest text-xs transition-all">
                                        <User size={16} />
                                        User Details
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 font-black uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-gray-900 transition-all">
                                        <Shield size={16} />
                                        Security
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 font-black uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-gray-900 transition-all">
                                        <CreditCard size={16} />
                                        Payment Methods
                                    </button>
                                    <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 font-black uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-gray-900 transition-all">
                                        <Bell size={16} />
                                        Notifications
                                    </button>
                                </nav>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <main className="lg:w-2/3 space-y-8">
                            <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100">
                                <div className="flex justify-between items-center mb-10">
                                    <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Profile Information</h3>
                                    <button className="flex items-center gap-2 text-primary font-black uppercase tracking-widest text-xs hover:underline decoration-2 underline-offset-4">
                                        <Edit3 size={14} />
                                        Edit Profile
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 underline decoration-primary/30 decoration-4 underline-offset-8">User Name</label>
                                        <p className="text-base font-bold text-gray-900">{user?.name}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 underline decoration-primary/30 decoration-4 underline-offset-8">Email Address</label>
                                        <p className="text-base font-bold text-gray-900">{user?.email}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 underline decoration-primary/30 decoration-4 underline-offset-8">Phone Number</label>
                                        <p className="text-base font-bold text-gray-900">{user?.phoneNumber || '+91 98765 43210'}</p>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2 underline decoration-primary/30 decoration-4 underline-offset-8">Shipping Address</label>
                                        <p className="text-base font-bold text-gray-900 leading-relaxed">
                                            {user?.address || "123 Style Avenue, Fashion District, Mumbai, 400001"}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-12 pt-10 border-t border-gray-100">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">Account Bio</h4>
                                    <p className="text-sm text-gray-600 leading-relaxed font-medium">
                                        Fashion enthusiast and StyleZone member since 2026. Lover of luxury textures and sustainable collections.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Link to="/my-orders" className="bg-white rounded-[32px] p-8 border border-gray-100 shadow-sm flex flex-col justify-center hover:shadow-xl hover:border-primary/20 transition-all group">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Total Orders</h4>
                                    <p className="text-4xl font-black text-gray-900">02</p>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 group-hover:text-primary transition-colors">View History →</p>
                                </Link>
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
