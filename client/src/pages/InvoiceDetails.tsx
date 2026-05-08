import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useGetInvoiceByIdQuery, usePayInvoiceMutation } from '../services/invoiceApi';
import { CheckCircle, Printer, ArrowLeft } from 'lucide-react';

const InvoiceDetails = () => {
    const { id } = useParams<{ id: string }>();
    const { data: invoice, isLoading, error } = useGetInvoiceByIdQuery(id || '');
    const [payInvoice, { isLoading: isPaying }] = usePayInvoiceMutation();

    const handlePayment = async () => {
        try {
            await payInvoice(id).unwrap();
            alert('Payment successful!');
            window.location.reload();
        } catch (err) {
            alert('Payment failed. Please try again.');
        }
    };

    if (isLoading) return <div className="text-center py-20">Loading...</div>;
    if (error || !invoice) return <div className="text-center py-20 text-red-500">Invoice not found</div>;

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />
            <div className="container mx-auto px-4 py-8 max-w-4xl">
                <Link to="/invoices" className="flex items-center text-gray-500 hover:text-primary mb-6">
                    <ArrowLeft size={20} className="mr-2" />
                    Back to Invoices
                </Link>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <div className="bg-gray-800 text-white p-8 flex justify-between items-center">
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-wider">Invoice</p>
                            <h1 className="text-3xl font-bold">{invoice.invoice_number}</h1>
                        </div>
                        <div className={`px-4 py-2 rounded-full border text-sm font-bold uppercase ${invoice.status === 'paid' ? 'bg-green-500 border-green-400 text-white' : 'bg-yellow-500 border-yellow-400 text-white'
                            }`}>
                            {invoice.status}
                        </div>
                    </div>

                    <div className="p-8">
                        <div className="flex flex-col md:flex-row justify-between mb-12">
                            <div>
                                <h3 className="text-gray-500 text-sm uppercase mb-2">Billed To</h3>
                                <p className="font-bold text-gray-800">{invoice.user?.first_name} {invoice.user?.last_name}</p>
                                <p className="text-gray-600">{invoice.user?.email}</p>
                            </div>
                            <div className="mt-6 md:mt-0 text-right">
                                <div className="mb-4">
                                    <h3 className="text-gray-500 text-sm uppercase mb-1">Issue Date</h3>
                                    <p className="font-bold text-gray-800">{new Date(invoice.issue_date).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <h3 className="text-gray-500 text-sm uppercase mb-1">Due Date</h3>
                                    <p className="font-bold text-gray-800">{new Date(invoice.due_date).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </div>

                        <div className="border-t border-gray-100 py-8">
                            <h3 className="font-bold text-gray-800 mb-4">Invoice Items</h3>
                            <table className="w-full text-left">
                                <thead className="text-gray-500 text-sm border-b">
                                    <tr>
                                        <th className="pb-3">Description</th>
                                        <th className="pb-3 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr className="border-b">
                                        <td className="py-4 font-medium text-gray-800">Subscription Renewal</td>
                                        <td className="py-4 text-right font-bold">${Number(invoice.total_amount).toFixed(2)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="flex justify-end mt-6">
                            <div className="text-right">
                                <p className="text-gray-500">Total Due</p>
                                <p className="text-4xl font-bold text-primary">${Number(invoice.total_amount).toFixed(2)}</p>
                            </div>
                        </div>

                        <div className="mt-12 flex justify-between items-center border-t pt-8">
                            <button className="flex items-center text-gray-500 hover:text-gray-800" onClick={() => window.print()}>
                                <Printer size={20} className="mr-2" />
                                Print Invoice
                            </button>

                            {invoice.status !== 'paid' && (
                                <button
                                    onClick={handlePayment}
                                    disabled={isPaying}
                                    className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 rounded-lg font-bold shadow-lg transform hover:-translate-y-1 transition-all flex items-center"
                                >
                                    {isPaying ? 'Processing...' : (
                                        <>
                                            <CheckCircle size={20} className="mr-2" />
                                            Pay Now
                                        </>
                                    )}
                                </button>
                            )}
                            {invoice.status === 'paid' && (
                                <div className="text-green-500 font-bold flex items-center">
                                    <CheckCircle size={24} className="mr-2" />
                                    Paid in Full
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoiceDetails;
