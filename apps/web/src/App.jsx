import { Route, Routes } from 'react-router-dom';
import TopNav from './components/TopNav';
import SiteFooter from './components/SiteFooter';
import AdminPage from './pages/AdminPage';
import CartPage from './pages/CartPage';
import CatalogPage from './pages/CatalogPage';
import CheckoutPage from './pages/CheckoutPage';
import CustomerPage from './pages/CustomerPage';
import InHouseOrderPage from './pages/InHouseOrderPage';
import LandingPage from './pages/LandingPage';
import ManagementPage from './pages/ManagementPage';
import ProductDetailPage from './pages/ProductDetailPage';
import ReportsPage from './pages/ReportsPage';
import SecurityPage from './pages/SecurityPage';
import StudentProfilesPage from './pages/StudentProfilesPage';
import VendorPage from './pages/VendorPage';

export default function App() {
    return (
        <div className="app-shell">
            <TopNav />
            <main>
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/catalog" element={<CatalogPage />} />
                    <Route path="/product/:id" element={<ProductDetailPage />} />
                    <Route path="/customer" element={<CustomerPage />} />
                    <Route path="/students" element={<StudentProfilesPage />} />
                    <Route path="/cart" element={<CartPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                    <Route path="/admin" element={<AdminPage />} />
                    <Route path="/management" element={<ManagementPage />} />
                    <Route path="/vendor" element={<VendorPage />} />
                    <Route path="/inhouse" element={<InHouseOrderPage />} />
                    <Route path="/reports" element={<ReportsPage />} />
                    <Route path="/security" element={<SecurityPage />} />
                </Routes>
            </main>
            <SiteFooter />
        </div>
    );
}
