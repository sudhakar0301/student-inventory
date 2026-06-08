import { useState } from 'react';
import { apiGet, apiSend } from '../services/api';

export default function InHouseOrderPage() {
    const [customerLookupId, setCustomerLookupId] = useState('c1');
    const [customer, setCustomer] = useState(null);
    const [form, setForm] = useState({
        customerId: 'c1',
        studentId: 's1',
        salesChannel: 'Walk-in',
        paymentMode: 'Cash',
        notes: '',
        items: [{ productId: 'p1', quantity: 1, unitPrice: 2499 }],
    });
    const [created, setCreated] = useState(null);

    const lookupCustomer = async () => {
        const data = await apiGet(`/api/v1/customers/${customerLookupId}`);
        setCustomer(data);
        setForm({ ...form, customerId: data.id });
    };

    const createCustomer = async () => {
        const response = await apiSend('/api/v1/auth/register', 'POST', {
            name: `Walk-in ${Date.now()}`,
            email: `walkin${Date.now()}@example.com`,
            phone: '+91-9000001111',
        });
        setCustomer(response.customer);
        setForm({ ...form, customerId: response.customer.id });
    };

    const submit = async () => {
        const response = await apiSend('/api/v1/inhouse-orders', 'POST', form);
        setCreated(response);
    };

    const loadInvoice = async () => {
        const invoice = await apiGet(`/api/v1/invoices/${created.id}`);
        alert(`Invoice generated: ${invoice.invoiceNo}`);
    };

    return (
        <section className="gold-theme page">
            <h2>In-House Order Entry</h2>
            <article className="card row">
                <input value={customerLookupId} onChange={(e) => setCustomerLookupId(e.target.value)} placeholder="Lookup customer id" />
                <button className="btn-secondary" onClick={lookupCustomer}>Lookup Customer</button>
                <button className="btn-secondary" onClick={createCustomer}>Create Walk-in Customer</button>
            </article>

            {customer ? (
                <article className="card top-gap">
                    <h3>Customer</h3>
                    <p>{customer.name}</p>
                    <p>{customer.email}</p>
                </article>
            ) : null}

            <article className="card grid-2">
                <label>Customer<input value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} /></label>
                <label>Student<input value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} /></label>
                <label>Sales Channel<input value={form.salesChannel} onChange={(e) => setForm({ ...form, salesChannel: e.target.value })} /></label>
                <label>Payment Mode<input value={form.paymentMode} onChange={(e) => setForm({ ...form, paymentMode: e.target.value })} /></label>
                <label>Product ID<input value={form.items[0].productId} onChange={(e) => setForm({ ...form, items: [{ ...form.items[0], productId: e.target.value }] })} /></label>
                <label>Quantity<input type="number" value={form.items[0].quantity} onChange={(e) => setForm({ ...form, items: [{ ...form.items[0], quantity: Number(e.target.value) }] })} /></label>
                <label>Unit Price<input type="number" value={form.items[0].unitPrice} onChange={(e) => setForm({ ...form, items: [{ ...form.items[0], unitPrice: Number(e.target.value) }] })} /></label>
                <label className="full-width">Notes<textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></label>
            </article>

            <button className="btn-primary" onClick={submit}>Submit Offline Order</button>

            {created && (
                <article className="card">
                    <h3>Offline Order Created: {created.id}</h3>
                    <p>Source: {created.source}</p>
                    <p>Status: {created.status}</p>
                    <button className="btn-secondary" onClick={loadInvoice}>Generate Invoice</button>
                </article>
            )}
        </section>
    );
}
