import { lazy, Suspense } from "react";
import { Link, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import Tours from "./pages/Tours";
import TourDetail from "./pages/TourDetail";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Hotels from "./pages/Hotels";
import HotelDetail from "./pages/HotelDetail";
import Packages from "./pages/Packages";
import PackageDetail from "./pages/PackageDetail";
import Experiences from "./pages/Experiences";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Credits from "./pages/Credits";
import Install from "./pages/Install";
import Account from "./pages/Account";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Payment from "./pages/Payment";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Forgot from "./pages/auth/Forgot";
const AdminLayout = lazy(() => import("./pages/admin/AdminLayout"));
const Dashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminBookings = lazy(() => import("./pages/admin/Bookings"));
const ToursAdmin = lazy(() => import("./pages/admin/ToursAdmin"));
const Customers = lazy(() => import("./pages/admin/Customers"));
const ReviewsAdmin = lazy(() => import("./pages/admin/ReviewsAdmin"));
const PaymentsAdmin = lazy(() => import("./pages/admin/PaymentsAdmin"));
const Coupons = lazy(() => import("./pages/admin/Coupons"));
const SettingsAdmin = lazy(() => import("./pages/admin/SettingsAdmin"));
const Reports = lazy(() => import("./pages/admin/Reports"));
const Content = lazy(() => import("./pages/admin/Content"));
const Translations = lazy(() => import("./pages/admin/Translations"));

function NotFound() {
  return (
    <div className="container-x flex min-h-[60dvh] flex-col items-center justify-center py-24 text-center">
      <p className="text-7xl font-extrabold text-gold">404</p>
      <h1 className="mt-3 text-2xl font-bold text-navy">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-soft">The page you are looking for has moved or never existed.</p>
      <Link to="/" className="btn-gold mt-6">Back to home</Link>
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<div className="flex min-h-dvh items-center justify-center bg-navy"><span className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" /></div>}>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="tours" element={<Tours />} />
        <Route path="tours/:slug" element={<TourDetail />} />
        <Route path="destinations" element={<Destinations />} />
        <Route path="destinations/:id" element={<DestinationDetail />} />
        <Route path="hotels" element={<Hotels />} />
        <Route path="hotels/:slug" element={<HotelDetail />} />
        <Route path="packages" element={<Packages />} />
        <Route path="packages/:slug" element={<PackageDetail />} />
        <Route path="experiences" element={<Experiences />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="faq" element={<FAQ />} />
        <Route path="terms" element={<Terms />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="credits" element={<Credits />} />
        <Route path="install" element={<Install />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<Forgot />} />
        <Route path="account" element={<Account />} />
        <Route path="booking/:slug" element={<Checkout />} />
        <Route path="confirmation/:ref" element={<Confirmation />} />
        <Route path="payment/:ref" element={<Payment />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="tours" element={<ToursAdmin />} />
        <Route path="customers" element={<Customers />} />
        <Route path="reviews" element={<ReviewsAdmin />} />
        <Route path="payments" element={<PaymentsAdmin />} />
        <Route path="coupons" element={<Coupons />} />
        <Route path="settings" element={<SettingsAdmin />} />
        <Route path="reports" element={<Reports />} />
        <Route path="content" element={<Content />} />
        <Route path="translations" element={<Translations />} />
      </Route>
    </Routes>
    </Suspense>
  );
}
