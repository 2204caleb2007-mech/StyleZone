import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

// Auth Pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import ForgotPassword from "./pages/auth/ForgotPassword";

// StyleZone Pages
import StyleZoneHome from "./stylezone/pages/Home";
import Shop from "./stylezone/pages/Shop";
import ProductDetails from "./stylezone/pages/ProductDetails";
import Cart from "./stylezone/pages/Cart";
import CheckoutSuccess from "./stylezone/pages/CheckoutSuccess";
import Profile from "./stylezone/pages/Profile";
import MyOrders from "./stylezone/pages/MyOrders";
import OrderDetails from "./stylezone/pages/OrderDetails";
import StyleZoneInvoices from "./stylezone/pages/Invoices";
import StyleZoneInvoiceDetails from "./stylezone/pages/InvoiceDetails";
import { CartProvider } from "./stylezone/contexts/CartContext";

// Dashboard Layout
import { DashboardLayout } from "./components/layout/DashboardLayout";

// App Pages
import Dashboard from "./pages/Dashboard";
import Revenue from "./pages/Revenue";
import Products from "./pages/Products";
import Plans from "./pages/Plans";
import Subscriptions from "./pages/Subscriptions";
import Invoices from "./pages/Invoices";
import Payments from "./pages/Payments";
// import Discounts from "./pages/Discounts";  // Removed duplicate
// import Taxes from "./pages/Taxes";          // Removed duplicate
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import UsersPage from "./pages/Users";
import SubscriptionDetails from "./pages/SubscriptionDetails";
import AdminProductDetails from "./pages/AdminProductDetails";
import AdminUserDetails from "./pages/AdminUserDetails";
import About from "./stylezone/pages/About";
import Contact from "./stylezone/pages/Contact";
import MySubscriptions from "./stylezone/pages/MySubscriptions";
import Attributes from "./pages/configuration/Attributes";
import RecurringPlans from "./pages/configuration/RecurringPlans";
import QuotationTemplates from "./pages/configuration/QuotationTemplates";
import Discounts from "./pages/configuration/Discounts";
import Taxes from "./pages/configuration/Taxes";
import FloatingHomeButton from "./components/FloatingHomeButton";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Protected Route wrapper
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

// Public Route wrapper (redirects to dashboard if authenticated)
function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    // If admin/staff, go to dashboard. If customer, go to home.
    if (user?.role === 'admin' || user?.role === 'staff') {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* StyleZone Customer Routes */}
      <Route path="/" element={<StyleZoneHome />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout-success" element={<CheckoutSuccess />} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
      <Route path="/my-orders" element={<ProtectedRoute><MyOrders /></ProtectedRoute>} />
      <Route path="/my-subscriptions" element={<ProtectedRoute><MySubscriptions /></ProtectedRoute>} />
      <Route path="/order/:id" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>} />
      <Route path="/invoice/:id" element={<ProtectedRoute><StyleZoneInvoiceDetails /></ProtectedRoute>} />
      <Route path="/my-invoices" element={<ProtectedRoute><StyleZoneInvoices /></ProtectedRoute>} />
      <Route path="/my-invoices/:id" element={<ProtectedRoute><StyleZoneInvoiceDetails /></ProtectedRoute>} />

      {/* Public Auth Routes */}
      <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
      <Route path="/signup" element={<PublicRoute><Signup /></PublicRoute>} />
      <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />

      {/* Protected Dashboard Routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/revenue" element={<Revenue />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<AdminProductDetails />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/subscriptions" element={<Subscriptions />} />
        <Route path="/subscriptions/:id" element={<SubscriptionDetails />} />
        <Route path="/invoices" element={<Invoices />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/discounts" element={<Discounts />} />
        <Route path="/taxes" element={<Taxes />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/users" element={<UsersPage />} />
        <Route path="/users/:id" element={<AdminUserDetails />} />

        {/* Configuration Routes */}
        <Route path="/config/attributes" element={<Attributes />} />
        <Route path="/config/recurring-plans" element={<RecurringPlans />} />
        <Route path="/config/quotation-templates" element={<QuotationTemplates />} />
        <Route path="/config/discounts" element={<Discounts />} />
        <Route path="/config/taxes" element={<Taxes />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <CartProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
            <FloatingHomeButton />
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
