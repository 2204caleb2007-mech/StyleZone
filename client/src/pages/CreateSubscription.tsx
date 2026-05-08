

const CreateSubscription = () => {
    //   const [plan, setPlan] = useState('');

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Create Subscription</h1>
            <div className="bg-white p-8 rounded-xl shadow-md max-w-2xl mx-auto">
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Customer</label>
                        <select className="input-field">
                            <option>Select a customer...</option>
                            <option>John Doe</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Plan</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="border rounded-lg p-4 cursor-pointer hover:border-primary hover:bg-purple-50 transition-all">
                                <h3 className="font-bold text-gray-800">Basic</h3>
                                <p className="text-primary font-bold mt-2">$29/mo</p>
                            </div>
                            <div className="border rounded-lg p-4 cursor-pointer border-primary bg-purple-50 ring-2 ring-primary ring-opacity-50">
                                <h3 className="font-bold text-gray-800">Pro</h3>
                                <p className="text-primary font-bold mt-2">$99/mo</p>
                            </div>
                            <div className="border rounded-lg p-4 cursor-pointer hover:border-primary hover:bg-purple-50 transition-all">
                                <h3 className="font-bold text-gray-800">Enterprise</h3>
                                <p className="text-primary font-bold mt-2">$299/mo</p>
                            </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full btn-primary py-3 text-lg">
                        Create Subscription
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreateSubscription;
