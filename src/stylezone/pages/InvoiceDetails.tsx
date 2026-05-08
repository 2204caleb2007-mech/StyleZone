import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { Download, CreditCard, ChevronLeft } from 'lucide-react';

const InvoiceDetails = () => {
    const { id } = useParams();
    const formattedId = id?.replace('-', '/') || 'INV/0015';

    // Mock data based on wireframe
    const invoice = {
        number: formattedId,
        orderNumber: 'S0001',
        date: '06/02/2026',
        source: 'Elite Plan',
        status: 'Paid',
        customer: {
            name: 'Ashish Menon',
            address: '45, High Street, South Mumbai, MH - 400001',
            email: 'ashish05menon@gmail.com'
        },
        products: [
            { name: 'Classic Navy Blazer', quantity: '2.00 Unit', price: 1200, tax: '15%', total: 2400 },
            { name: '10% on your order', quantity: '1', price: -120, tax: '', total: -120 }
        ],
        untaxed: 2280,
        tax: 360,
        total: 2640,
        paidDate: '06/02/2026',
        amountDue: 0
    };

    const downloadReceipt = () => {
        const receiptContent = `
STYLEZONE - INVOICE
--------------------------
Invoice Number: ${invoice.number}
Order Number: ${invoice.orderNumber}
Date: ${invoice.date}
Status: ${invoice.status}

CUSTOMER DETAILS
----------------
Name: ${invoice.customer.name}
Email: ${invoice.customer.email}
Address: ${invoice.customer.address}

INVOICE ITEMS
-------------
${invoice.products.map(p => `${p.name} - Qty: ${p.quantity} - Total: ₹${p.total}`).join('\n')}

TOTAL AMOUNT: ₹${invoice.total}
UNTAXED AMOUNT: ₹${invoice.untaxed}
TAX (15%): ₹${invoice.tax}
--------------------------
Thank you for shopping with StyleZone!
        `;
        const element = document.createElement("a");
        const file = new Blob([receiptContent], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `StyleZone_Invoice_${invoice.number.replace('/', '_')}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="font-poppins bg-white min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-16">
                <div className="max-w-6xl mx-auto">
                    {/* Top Navigation */}
                    <div className="mb-12">
                        <Link to={`/order/${invoice.orderNumber}`} className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-primary hover:underline underline-offset-4 decoration-2">
                            <ChevronLeft size={16} />
                            Back to Order {invoice.orderNumber}
                        </Link>
                    </div>

                    {/* Invoice Header */}
                    <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-16">
                        <div className="flex-1 space-y-6">
                            <h2 className="text-xl font-black text-gray-400 uppercase tracking-widest">Order/{invoice.orderNumber}/{invoice.number}</h2>
                            <h1 className="text-7xl font-black text-gray-900 uppercase tracking-tighter leading-tight">Invoice {invoice.number}</h1>

                            <div className="flex gap-12 pt-6">
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Invoice Date</h4>
                                    <p className="text-lg font-black text-gray-900">{invoice.date}</p>
                                </div>
                                <div>
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Source</h4>
                                    <p className="text-lg font-black text-gray-900">{invoice.source}</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full lg:w-96 space-y-8">
                            <div className="flex gap-4">
                                {invoice.amountDue > 0 && (
                                    <button className="flex-1 flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-stylezone-primary/90 transition-all shadow-xl shadow-primary/20">
                                        <CreditCard size={18} />
                                        Payment
                                    </button>
                                )}
                                <button
                                    onClick={downloadReceipt}
                                    className="flex-1 flex items-center justify-center gap-2 border-2 border-gray-100 text-gray-900 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:border-primary hover:text-primary transition-all bg-white"
                                >
                                    <Download size={18} />
                                    Download
                                </button>
                            </div>

                            <div className="bg-gray-50 rounded-[32px] p-8 border border-gray-100">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-6 underline decoration-primary decoration-4 underline-offset-8">Address</h3>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Customer Name</h4>
                                        <p className="font-black text-gray-900">{invoice.customer.name}</p>
                                    </div>
                                    <div className="pt-2">
                                        <p className="text-sm font-bold text-gray-500 leading-relaxed uppercase">{invoice.customer.address}</p>
                                    </div>
                                    <div className="pt-2">
                                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Email</h4>
                                        <p className="text-sm font-bold text-gray-900">{invoice.customer.email}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Products Table */}
                    <div className="bg-white rounded-[40px] shadow-2xl shadow-gray-100 border border-gray-100 overflow-hidden mb-12">
                        <table className="w-full text-left">
                            <thead className="bg-[#1a1c2c] text-white">
                                <tr>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60">Products</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Quantity</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Unit Price</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Taxes</th>
                                    <th className="px-10 py-8 text-[10px] font-black uppercase tracking-widest opacity-60 text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {invoice.products.map((item, idx) => (
                                    <tr key={idx} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-10 py-8 font-black text-gray-900 uppercase tracking-tighter text-lg">{item.name}</td>
                                        <td className="px-10 py-8 font-bold text-gray-400 text-right">{item.quantity}</td>
                                        <td className="px-10 py-8 font-bold text-gray-600 text-right">{item.price} Rs</td>
                                        <td className="px-10 py-8 font-bold text-gray-400 text-right">{item.tax || '-'}</td>
                                        <td className="px-10 py-8 font-black text-gray-900 text-right text-lg">{item.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Footer Totals */}
                    <div className="flex flex-col md:flex-row justify-between items-start gap-12 px-10">
                        <div className="space-y-4 max-w-sm">
                            <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Payment Term</h4>
                            <p className="text-2xl font-black text-gray-900 tracking-tighter italic">Immediate Payment</p>
                            <p className="text-xs text-gray-400 font-bold leading-relaxed">Please ensure payment is completed within the billing cycle to maintain your Elite status and uninterrupted access to the collection.</p>
                        </div>

                        <div className="w-full md:w-96 space-y-4">
                            <div className="flex justify-between items-center py-2">
                                <span className="text-xs font-black uppercase tracking-widest text-gray-400">Untaxed Amount</span>
                                <span className="font-bold text-gray-900">{invoice.untaxed}</span>
                            </div>
                            <div className="flex justify-between items-center py-2">
                                <span className="text-xs font-black uppercase tracking-widest text-gray-400">Tax 15%</span>
                                <span className="font-bold text-gray-900">{invoice.tax}</span>
                            </div>
                            <div className="flex justify-between items-center py-6 border-y-2 border-gray-900">
                                <span className="text-xl font-black uppercase tracking-tight text-gray-900">Total</span>
                                <span className="text-3xl font-black text-primary">₹{invoice.total}</span>
                            </div>
                            <div className="flex justify-between items-center py-2 text-green-500">
                                <span className="text-xs font-black uppercase tracking-widest">Paid on {invoice.paidDate}</span>
                                <span className="font-bold">{invoice.total}</span>
                            </div>
                            <div className="flex justify-between items-center py-4 bg-gray-900 text-white px-6 rounded-2xl">
                                <span className="text-xs font-black uppercase tracking-widest opacity-60">Amount Due</span>
                                <span className="text-xl font-black italic">₹{invoice.amountDue}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceDetails;
