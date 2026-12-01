import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAppState } from './context/AppStateContext';
import CustomerLayout from './layouts/CustomerLayout';
import FarmerLayout from './layouts/FarmerLayout';
import AuthPage from './pages/AuthPage';
import WelcomePage from './pages/WelcomePage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import CropDetailCheckoutPage from './pages/customer/CropDetailCheckoutPage';
import CustomerMarketPage from './pages/customer/CustomerMarketPage';
import CustomerOrdersPage from './pages/customer/CustomerOrdersPage';
import CustomerProfilePage from './pages/customer/CustomerProfilePage';
import FarmerAddCropPage from './pages/farmer/FarmerAddCropPage';
import FarmerHomePage from './pages/farmer/FarmerHomePage';
import FarmerStatusPage from './pages/farmer/FarmerStatusPage';

function FarmerGuard() {
  const { currentUser } = useAppState();
  return currentUser?.role === 'farmer' ? <Outlet /> : <Navigate to="/auth/farmer" replace />;
}

function CustomerGuard() {
  const { currentUser } = useAppState();
  return currentUser?.role === 'customer' ? <Outlet /> : <Navigate to="/auth/customer" replace />;
}

function AdminGuard() {
  const { adminUnlocked } = useAppState();
  return adminUnlocked ? <Outlet /> : <Navigate to="/admin" replace />;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence initial={false}>
      <Routes location={location} key={location.pathname}>
        {/* Startup & Auth Routes */}
        <Route path="/" element={<WelcomePage />} />
        <Route path="/auth/:role" element={<AuthPage />} />

        {/* Farmer Dedicated Routes */}
        <Route element={<FarmerGuard />}>
          <Route path="/farmer" element={<FarmerLayout />}>
            <Route index element={<Navigate to="/farmer/home" replace />} />
            <Route path="home" element={<FarmerHomePage />} />
            <Route path="add-crop" element={<FarmerAddCropPage />} />
            <Route path="status" element={<FarmerStatusPage />} />
          </Route>
        </Route>

        {/* Customer Dedicated Routes */}
        <Route element={<CustomerGuard />}>
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<Navigate to="/customer/market" replace />} />
            <Route path="market" element={<CustomerMarketPage />} />
            <Route path="crop/:id" element={<CropDetailCheckoutPage />} />
            <Route path="orders" element={<CustomerOrdersPage />} />
            <Route path="profile" element={<CustomerProfilePage />} />
          </Route>
        </Route>

        {/* Admin Isolated Routes */}
        <Route path="/admin" element={<AdminLoginPage />} />
        <Route element={<AdminGuard />}>
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

