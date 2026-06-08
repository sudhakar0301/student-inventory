import { useEffect, useState } from 'react';
import { apiGet, apiSend } from '../services/api';

export default function CustomerPage() {
    const [customer, setCustomer] = useState(null);
    const [orders, setOrders] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [authMessage, setAuthMessage] = useState('');
    const [registration, setRegistration] = useState({ name: '', email: '', phone: '' });
    const [login, setLogin] = useState({ email: 'priya@example.com' });
    const [otp, setOtp] = useState({ sessionId: '', code: '' });
    const [profile, setProfile] = useState({ name: '', phone: '' });

    const loadCustomer = () => {
        apiGet('/api/v1/customers/c1').then((data) => {
            setCustomer(data);
            setProfile({ name: data.name, phone: data.phone || '' });
        }).catch(console.error);
        apiGet('/api/v1/orders/customer/c1').then(setOrders).catch(console.error);
        apiGet('/api/v1/wishlist/c1').then(setWishlist).catch(console.error);
    };

    useEffect(() => {
        loadCustomer();
    }, []);

    const registerCustomer = async () => {
        const response = await apiSend('/api/v1/auth/register', 'POST', registration);
        setAuthMessage(`Registered: ${response.customer.email}`);
    };

    const loginCustomer = async () => {
        const response = await apiSend('/api/v1/auth/login', 'POST', login);
        setAuthMessage(`Logged in as ${response.customer.name}`);
    };

    const requestOtp = async () => {
        const response = await apiSend('/api/v1/auth/request-otp', 'POST', { email: login.email });
        setOtp({ ...otp, sessionId: response.sessionId });
        setAuthMessage(`OTP session created. Demo OTP: ${response.demoOtp}`);
    };

    const verifyOtp = async () => {
        await apiSend('/api/v1/auth/verify-otp', 'POST', { sessionId: otp.sessionId, otp: otp.code });
        setAuthMessage('OTP verified');
        loadCustomer();
    };

    const resetPassword = async () => {
        const response = await apiSend('/api/v1/auth/reset-password', 'POST', { email: login.email });
        setAuthMessage(response.message);
    };

    const updateProfile = async () => {
        await apiSend('/api/v1/customers/c1', 'PUT', profile);
        loadCustomer();
    };

    const requestReturn = async (orderId) => {
        await apiSend(`/api/v1/orders/${orderId}/return`, 'POST', { reason: 'Size mismatch' });
        loadCustomer();
    };

    const getInvoice = async (orderId) => {
        const invoice = await apiGet(`/api/v1/invoices/${orderId}`);
        alert(`Invoice generated: ${invoice.invoiceNo}`);
    };

    const downloadInvoicePdf = async (orderId) => {
        const response = await apiGet(`/api/v1/invoices/${orderId}/pdf`);
        alert(`PDF ready: ${response.fileName}`);
    };

    const generateCreditNote = async (orderId) => {
        const response = await apiSend(`/api/v1/invoices/${orderId}/credit-note`, 'POST', { reason: 'Partial adjustment' });
        alert(`Credit note created: ${response.id}`);
    };

    const generateRefundInvoice = async (orderId) => {
        const response = await apiSend(`/api/v1/invoices/${orderId}/refund-invoice`, 'POST', { amount: 250 });
        alert(`Refund invoice created: ${response.id}`);
    };

    return (
        <section className="gold-theme page">
            <h2>Customer Profile</h2>
            <article className="card grid-2">
                <div>
                    <h3>Registration</h3>
                    <label>Name<input value={registration.name} onChange={(e) => setRegistration({ ...registration, name: e.target.value })} /></label>
                    <label>Email<input value={registration.email} onChange={(e) => setRegistration({ ...registration, email: e.target.value })} /></label>
                    <label>Phone<input value={registration.phone} onChange={(e) => setRegistration({ ...registration, phone: e.target.value })} /></label>
                    <button className="btn-primary" onClick={registerCustomer}>Register</button>
                </div>
                <div>
                    <h3>Login and Verification</h3>
                    <label>Email<input value={login.email} onChange={(e) => setLogin({ ...login, email: e.target.value })} /></label>
                    <div className="row">
                        <button className="btn-secondary" onClick={loginCustomer}>Login</button>
                        <button className="btn-secondary" onClick={requestOtp}>Request OTP</button>
                        <button className="btn-secondary" onClick={resetPassword}>Reset Password</button>
                    </div>
                    <label>OTP Session<input value={otp.sessionId} onChange={(e) => setOtp({ ...otp, sessionId: e.target.value })} /></label>
                    <label>OTP Code<input value={otp.code} onChange={(e) => setOtp({ ...otp, code: e.target.value })} /></label>
                    <button className="btn-primary" onClick={verifyOtp}>Verify OTP</button>
                </div>
            </article>

            {authMessage ? <article className="card top-gap"><p>{authMessage}</p></article> : null}

            {customer && (
                <article className="card top-gap">
                    <h3>{customer.name}</h3>
                    <p>{customer.email}</p>
                    <p>{customer.phone}</p>
                    <p>Verified: {customer.verified ? 'Yes' : 'No'}</p>
                    <div className="grid-2">
                        <label>Name<input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></label>
                        <label>Phone<input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} /></label>
                    </div>
                    <button className="btn-secondary" onClick={updateProfile}>Update Profile</button>
                    <h4>Addresses</h4>
                    {(customer.addresses || []).map((address) => (
                        <p key={address.id}>{address.label}: {address.line1}, {address.city}, {address.state} - {address.pincode}</p>
                    ))}
                </article>
            )}

            <h3>Wishlist</h3>
            <div className="grid-3">
                {wishlist.map((item) => (
                    <article className="card" key={item.id}>
                        <p>{item.name}</p>
                        <p>Rs. {item.price}</p>
                    </article>
                ))}
            </div>

            <h3>Order History</h3>
            <div className="grid-3">
                {orders.map((order) => (
                    <article className="card" key={order.id}>
                        <p>Order: {order.id}</p>
                        <p>Status: {order.status}</p>
                        <p>Source: {order.source}</p>
                        <p>Return Requested: {order.returnRequested ? 'Yes' : 'No'}</p>
                        <div className="row">
                            <button className="btn-secondary" onClick={() => getInvoice(order.id)}>Invoice</button>
                            <button className="btn-secondary" onClick={() => downloadInvoicePdf(order.id)}>PDF</button>
                            <button className="btn-secondary" onClick={() => generateCreditNote(order.id)}>Credit Note</button>
                            <button className="btn-secondary" onClick={() => generateRefundInvoice(order.id)}>Refund Invoice</button>
                            <button className="btn-secondary" onClick={() => requestReturn(order.id)}>Return</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
