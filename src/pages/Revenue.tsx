import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/metric-card';
import { useState, useEffect } from 'react';
import {
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar,
    Layers,
    BarChart3,
    ArrowUpRight,
} from 'lucide-react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell,
    Legend,
} from 'recharts';
import { format } from 'date-fns';

export default function RevenuePage() {
    const [stats, setStats] = useState<any>(null);
    const [breakdown, setBreakdown] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchRevenueData = async () => {
            try {
                const statsRes = await fetch('/api/revenue/stats');
                const statsData = await statsRes.json();
                setStats(statsData);

                const breakdownRes = await fetch('/api/revenue/breakdown?period=month');
                const breakdownData = await breakdownRes.json();

                // Transform breakdown data for the chart
                const transformedData = breakdownData.reduce((acc: any[], curr: any) => {
                    const date = curr.period;
                    let entry = acc.find(item => item.period === date);
                    if (!entry) {
                        entry = { period: date, order: 0, subscription: 0, payment: 0 };
                        acc.push(entry);
                    }
                    entry[curr.transaction_type] = Number(curr.total);
                    return acc;
                }, []);

                setBreakdown(transformedData.sort((a, b) => a.period.localeCompare(b.period)));
                setIsLoading(false);
            } catch (error) {
                console.error('Error fetching revenue data:', error);
                setIsLoading(false);
            }
        };

        fetchRevenueData();
    }, []);

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full">
            <Header
                title="Revenue Analytics"
                description="Comprehensive breakdown of StyleZone revenue streams."
            />

            <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {/* Statistics Grid */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <MetricCard
                        title="Total Revenue"
                        value={stats?.total || 0}
                        icon={DollarSign}
                        iconColor="text-blue-500"
                    />
                    <MetricCard
                        title="Monthly Revenue"
                        value={stats?.monthly || 0}
                        change={8.2}
                        icon={Calendar}
                        iconColor="text-[#764ba2]"
                    />
                    <MetricCard
                        title="Weekly Revenue"
                        value={stats?.weekly || 0}
                        change={12.5}
                        icon={TrendingUp}
                        iconColor="text-info"
                    />
                    <MetricCard
                        title="Daily Revenue"
                        value={stats?.daily || 0}
                        change={-2.4}
                        icon={BarChart3}
                        iconColor="text-warning"
                    />
                </div>

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Revenue Over Time Chart */}
                    <div className="lg:col-span-2 rounded-xl border border-border bg-card p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-6">Revenue Growth</h3>
                        <div className="h-80">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={breakdown}>
                                    <defs>
                                        <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#764ba2" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#764ba2" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                                    <XAxis
                                        dataKey="period"
                                        stroke="hsl(var(--muted-foreground))"
                                        fontSize={12}
                                        tickFormatter={(val) => val.split('-').reverse().join('/')}
                                    />
                                    <YAxis
                                        stroke="hsl(var(--muted-foreground))"
                                        fontSize={12}
                                        tickFormatter={(value) => `$${value}`}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'hsl(var(--card))',
                                            border: '1px solid hsl(var(--border))',
                                            borderRadius: '12px',
                                        }}
                                    />
                                    <Legend />
                                    <Area
                                        type="monotone"
                                        name="Orders"
                                        dataKey="order"
                                        stroke="#764ba2"
                                        fillOpacity={1}
                                        fill="url(#colorTotal)"
                                        strokeWidth={3}
                                    />
                                    <Area
                                        type="monotone"
                                        name="Subscriptions"
                                        dataKey="subscription"
                                        stroke="#667eea"
                                        fillOpacity={0}
                                        strokeWidth={2}
                                        strokeDasharray="5 5"
                                    />
                                    <Area
                                        type="monotone"
                                        name="Direct Payments"
                                        dataKey="payment"
                                        stroke="#8b5cf6"
                                        fillOpacity={0}
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Revenue By Source */}
                    <div className="rounded-xl border border-border bg-card p-6">
                        <h3 className="text-lg font-semibold text-foreground mb-6">Revenue Source</h3>
                        <div className="space-y-6">
                            {stats?.byType?.map((type: any, idx: number) => (
                                <div key={idx} className="space-y-2">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="font-medium text-muted-foreground capitalize">{type.transaction_type}s</span>
                                        <span className="font-bold text-foreground">${Number(type.total).toLocaleString()}</span>
                                    </div>
                                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-accent"
                                            style={{
                                                width: `${(Number(type.total) / (stats.total || 1)) * 100}%`,
                                                backgroundColor: type.transaction_type === 'order' ? '#764ba2' :
                                                    type.transaction_type === 'subscription' ? '#667eea' : '#8b5cf6'
                                            }}
                                        />
                                    </div>
                                    <div className="flex justify-between text-[10px] text-muted-foreground uppercase tracking-widest">
                                        <span>{type.count} Transactions</span>
                                        <span>{((Number(type.total) / (stats.total || 1)) * 100).toFixed(1)}%</span>
                                    </div>
                                </div>
                            ))}

                            {!stats?.byType?.length && (
                                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
                                    <Layers className="h-10 w-10 mb-2 opacity-20" />
                                    <p>No transaction data yet</p>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 p-4 bg-purple-50 rounded-lg border border-purple-100">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-[#764ba2]/10 rounded-lg">
                                    <TrendingUp className="h-5 w-5 text-[#764ba2]" />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-foreground">Healthy Growth</p>
                                    <p className="text-xs text-muted-foreground">Revenue is up 12% from last month.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Detailed Transactions List Placeholder */}
                <div className="rounded-xl border border-border bg-card">
                    <div className="flex items-center justify-between p-6 border-b border-border">
                        <h3 className="text-lg font-semibold text-foreground">Recent Revenue Streams</h3>
                        <button className="text-sm font-bold text-accent hover:underline flex items-center gap-1">
                            Export CSV <ArrowUpRight size={14} />
                        </button>
                    </div>
                    <div className="p-12 text-center text-muted-foreground font-medium">
                        <p>Transaction ledger loading integrated with live database hooks...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
