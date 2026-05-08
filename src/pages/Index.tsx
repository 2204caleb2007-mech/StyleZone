import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingBag, ArrowRight, Shield, TrendingUp, CreditCard, BarChart3, Check } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Role-Based Access',
    description: 'Secure admin, internal user, and customer portals with granular permissions.',
  },
  {
    icon: TrendingUp,
    title: 'Automated Billing',
    description: 'Set up recurring billing cycles that run automatically without intervention.',
  },
  {
    icon: CreditCard,
    title: 'Payment Tracking',
    description: 'Track payments, manage invoices, and reconcile transactions in real-time.',
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reports',
    description: 'Generate comprehensive reports on revenue, subscriptions, and growth metrics.',
  },
];

const plans = [
  { name: 'Daily', desc: 'Per-day billing' },
  { name: 'Weekly', desc: '7-day cycles' },
  { name: 'Monthly', desc: 'Calendar month' },
  { name: 'Yearly', desc: 'Annual plans' },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <ShoppingBag className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">StyleZone</span>
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/login">Sign in</Link>
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
              <Link to="/signup">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5" />
        <div className="container relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
              <ShoppingBag className="h-4 w-4" />
              Elevate Your Style
            </div>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Automate Your{' '}
              <span className="text-accent">Recurring Revenue</span>
            </h1>
            <p className="mb-8 text-lg text-muted-foreground lg:text-xl">
              A powerful, secure, and modular subscription management platform built for SaaS and recurring revenue businesses. Automate billing, manage customers, and grow your business.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link to="/signup">
                  Join StyleZone
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/login">View Demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Billing Periods */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="container">
          <p className="mb-6 text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Flexible Billing Periods
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
            {plans.map((plan) => (
              <div key={plan.name} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                  <Check className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{plan.name}</p>
                  <p className="text-sm text-muted-foreground">{plan.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything You Need
            </h2>
            <p className="text-lg text-muted-foreground">
              From product setup to payment reconciliation, manage your entire subscription lifecycle in one place.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-lg"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 transition-colors group-hover:bg-accent/20">
                  <feature.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-2xl bg-primary p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-primary-foreground sm:text-4xl">
                Ready to Streamline Your Subscriptions?
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                Join thousands of customers who trust StyleZone for their fashion needs.
              </p>
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                <Link to="/signup">
                  Get Started Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <ShoppingBag className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">StyleZone</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} StyleZone. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
