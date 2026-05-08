import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/ui/metric-card';
import { StatusBadge } from '@/components/ui/status-badge';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import {
  CreditCard,
  TrendingUp,
  Users,
  FileText,
  AlertCircle,
  ArrowUpRight,
  Plus,
  RefreshCcw,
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
} from 'recharts';

// Sample data for charts
const revenueData = [
  { month: 'Jan', revenue: 4000, subscriptions: 24 },
  { month: 'Feb', revenue: 5200, subscriptions: 28 },
  { month: 'Mar', revenue: 4800, subscriptions: 26 },
  { month: 'Apr', revenue: 6100, subscriptions: 32 },
  { month: 'May', revenue: 5900, subscriptions: 31 },
  { month: 'Jun', revenue: 7200, subscriptions: 38 },
];

const recentSubscriptions = [
  { id: 'SUB-001', customer: 'Acme Corp', plan: 'Enterprise', status: 'active', amount: 299 },
  { id: 'SUB-002', customer: 'TechStart Inc', plan: 'Pro', status: 'active', amount: 99 },
  { id: 'SUB-003', customer: 'Design Studio', plan: 'Basic', status: 'quotation', amount: 49 },
  { id: 'SUB-004', customer: 'Growth Labs', plan: 'Pro', status: 'confirmed', amount: 99 },
];

const overdueInvoices = [
  { id: 'INV-001', customer: 'Old Client LLC', amount: 450, daysOverdue: 15 },
  { id: 'INV-002', customer: 'Slow Payer Inc', amount: 199, daysOverdue: 7 },
];

export default function Dashboard() {
  const { user, hasPermission } = useAuth();

  return (
    <div className="flex flex-col h-full">
      <Header
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'User'}`}
        description="Here's what's happening with your subscriptions today."
      />

      <div className="flex-1 p-6 space-y-6 overflow-y-auto pr-0">
        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Plus className="h-4 w-4 mr-2" />
            New Subscription
          </Button>
          <Button variant="outline">
            <FileText className="h-4 w-4 mr-2" />
            Create Invoice
          </Button>
          <Button variant="outline">
            <RefreshCcw className="h-4 w-4 mr-2" />
            Sync Data
          </Button>
        </div>

        {/* Metrics Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Active Subscriptions"
            value={127}
            change={12.5}
            icon={Users}
          />
          <MetricCard
            title="Monthly Revenue"
            value={28450}
            change={8.2}
            icon={TrendingUp}
            iconColor="text-success"
          />
          <MetricCard
            title="Pending Payments"
            value={5}
            change={-23}
            icon={CreditCard}
            iconColor="text-warning"
          />
          <MetricCard
            title="Overdue Invoices"
            value={2}
            change={-50}
            icon={AlertCircle}
            iconColor="text-destructive"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Revenue Chart */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Revenue Overview</h3>
                <p className="text-sm text-muted-foreground">Monthly recurring revenue</p>
              </div>
              <Button variant="ghost" size="sm" className="text-accent">
                View Report
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(271 76% 53%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(271 76% 53%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="month"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`₹${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(271 76% 53%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Subscriptions Chart */}
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold text-foreground">Subscription Growth</h3>
                <p className="text-sm text-muted-foreground">New subscriptions by month</p>
              </div>
              <Button variant="ghost" size="sm" className="text-accent">
                View Report
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis
                    dataKey="month"
                    stroke="hsl(var(--muted-foreground))"
                    fontSize={12}
                  />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar
                    dataKey="subscriptions"
                    fill="hsl(271 76% 53%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tables Row */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Subscriptions */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-lg font-semibold text-foreground">Recent Subscriptions</h3>
              <Button variant="ghost" size="sm" className="text-accent">
                View All
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            <div className="divide-y divide-border">
              {recentSubscriptions.map((sub) => (
                <div
                  key={sub.id}
                  className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent font-medium">
                      {sub.customer.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{sub.customer}</p>
                      <p className="text-sm text-muted-foreground">{sub.plan}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <StatusBadge status={sub.status} />
                    <span className="font-medium text-foreground">₹{sub.amount}/mo</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Overdue Invoices */}
          <div className="rounded-xl border border-border bg-card">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold text-foreground">Overdue Invoices</h3>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-xs font-medium text-destructive-foreground">
                  {overdueInvoices.length}
                </span>
              </div>
              <Button variant="ghost" size="sm" className="text-accent">
                View All
                <ArrowUpRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
            {overdueInvoices.length > 0 ? (
              <div className="divide-y divide-border">
                {overdueInvoices.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between p-4 hover:bg-muted/30 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-foreground">{invoice.id}</p>
                      <p className="text-sm text-muted-foreground">{invoice.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-destructive">₹{invoice.amount}</p>
                      <p className="text-sm text-muted-foreground">
                        {invoice.daysOverdue} days overdue
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10 mb-3">
                  <TrendingUp className="h-6 w-6 text-success" />
                </div>
                <p className="font-medium text-foreground">All caught up!</p>
                <p className="text-sm text-muted-foreground">No overdue invoices</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
