import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { useState, useEffect } from 'react';

const Invoices = () => {
    const [invoices, setInvoices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch('/api/invoices/my')
            .then(res => res.json())
            .then(data => {
                setInvoices(data);
                setIsLoading(false);
            })
            .catch(err => {
                console.error('Error loading invoices:', err);
                setIsLoading(false);
            });
    }, []);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'paid': return 'text-[#764ba2] bg-purple-50 border-purple-200';
            case 'sent': return 'text-blue-600 bg-blue-50 border-blue-200';
            case 'overdue': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-gray-600 bg-gray-50 border-gray-200';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'paid': return <CheckCircle size={16} />;
            case 'sent': return <Clock size={16} />;
            case 'overdue': return <AlertCircle size={16} />;
            default: return <FileText size={16} />;
        }
    };

    return (
        <div className="font-poppins bg-gray-50 min-h-screen">
            <Navbar />

            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">My Invoices</h1>

                {isLoading && (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                    </div>
                )}

                {!isLoading && invoices?.length === 0 && (
                    <div className="text-center py-20 bg-white rounded-xl shadow-sm">
                        <FileText size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-xl font-medium text-gray-800">No invoices found</h3>
                        <p className="text-gray-500 mt-2">You don't have any invoices yet.</p>
                    </div>
                )}

                <div className="grid gap-4">
                    {invoices?.map((invoice) => (
                        <div key={invoice.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center">
                            <div className="flex items-center space-x-4 mb-4 md:mb-0">
                                <div className={`p-3 rounded-lg ${getStatusColor(invoice.status)} bg-opacity-20`}>
                                    <FileText size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">{invoice.invoice_number}</h3>
                                    <p className="text-sm text-gray-500">Issued: {new Date(invoice.issue_date).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-6">
                                <div className="text-right">
                                    <p className="text-sm text-gray-500">Amount</p>
                                    <p className="text-xl font-bold text-gray-800">${Number(invoice.total_amount).toFixed(2)}</p>
                                </div>

                                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full border text-sm font-medium ${getStatusColor(invoice.status)}`}>
                                    {getStatusIcon(invoice.status)}
                                    <span className="capitalize">{invoice.status}</span>
                                </div>

                                <Link
                                    to={`/my-invoices/${invoice.id}`}
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg transition-colors font-medium"
                                >
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Invoices;
