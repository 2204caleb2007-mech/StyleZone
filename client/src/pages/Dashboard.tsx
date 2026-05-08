
const Dashboard = () => {
    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="card bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
                        <h3 className="text-2xl font-bold text-gray-800">$12,450</h3>
                        <span className="text-xs text-green-500 font-semibold">+12% from last month</span>
                    </div>
                </div>

                <div className="card bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
                    <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-500 font-medium">Active Subs</p>
                        <h3 className="text-2xl font-bold text-gray-800">1,240</h3>
                        <span className="text-xs text-green-500 font-semibold">+5% new users</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Recent Activity</h2>
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-gray-500 text-sm border-b">
                            <th className="pb-3 px-4">User</th>
                            <th className="pb-3 px-4">Action</th>
                            <th className="pb-3 px-4">Date</th>
                            <th className="pb-3 px-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="text-gray-600 text-sm">
                        <tr className="border-b hover:bg-gray-50 transition-colors">
                            <td className="py-3 px-4 font-medium text-gray-800">John Doe</td>
                            <td className="py-3 px-4">Subscribed to Basic Plan</td>
                            <td className="py-3 px-4">Oct 24, 2023</td>
                            <td className="py-3 px-4"><span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Active</span></td>
                        </tr>
                        <tr className="border-b hover:bg-gray-50 transition-colors">
                            <td className="py-3 px-4 font-medium text-gray-800">Jane Smith</td>
                            <td className="py-3 px-4">Upgraded to Pro</td>
                            <td className="py-3 px-4">Oct 23, 2023</td>
                            <td className="py-3 px-4"><span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">Completed</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
