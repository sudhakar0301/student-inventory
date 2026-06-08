import { useEffect, useState } from 'react';
import { apiGet, apiSend } from '../services/api';

export default function VendorPage() {
    const [vendors, setVendors] = useState([]);
    const [form, setForm] = useState({
        name: '',
        contact: '',
        address: '',
        taxDetails: '',
        bankInfo: '',
    });

    const load = () => apiGet('/api/v1/vendors').then(setVendors).catch(console.error);

    useEffect(() => {
        load();
    }, []);

    const addVendor = async () => {
        await apiSend('/api/v1/vendors', 'POST', form);
        setForm({ name: '', contact: '', address: '', taxDetails: '', bankInfo: '' });
        load();
    };

    const updateVendorStatus = async (vendorId, status) => {
        await apiSend(`/api/v1/vendors/${vendorId}/status`, 'PUT', { status });
        load();
    };

    return (
        <section className="gold-theme page">
            <h2>Vendor Management</h2>
            <article className="card grid-2">
                <label>Vendor name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                <label>Contact<input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} /></label>
                <label>Address<input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} /></label>
                <label>Tax details<input value={form.taxDetails} onChange={(e) => setForm({ ...form, taxDetails: e.target.value })} /></label>
                <label className="full-width">Bank info<input value={form.bankInfo} onChange={(e) => setForm({ ...form, bankInfo: e.target.value })} /></label>
                <div className="row full-width">
                    <button className="btn-primary" onClick={addVendor}>Onboard Vendor</button>
                </div>
            </article>

            <div className="grid-3">
                {vendors.map((vendor) => (
                    <article className="card" key={vendor.id}>
                        <img className="vendor-avatar" src="/assets/vendor-avatar.svg" alt={`${vendor.name} profile`} />
                        <h3>{vendor.name}</h3>
                        <p>{vendor.contact}</p>
                        <p>{vendor.address}</p>
                        <p>{vendor.taxDetails}</p>
                        <p>{vendor.bankInfo}</p>
                        <p>Status: {vendor.status}</p>
                        <p>Performance: {vendor.performanceScore || 0}</p>
                        <div className="row">
                            <button className="btn-secondary" onClick={() => updateVendorStatus(vendor.id, 'Approved')}>Approve</button>
                            <button className="btn-secondary" onClick={() => updateVendorStatus(vendor.id, 'Rejected')}>Reject</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
