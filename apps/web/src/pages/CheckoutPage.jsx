import { useState } from 'react';
import { apiSend } from '../services/api';

export default function CheckoutPage() {
    const [step, setStep] = useState(1);
    const [checkoutType, setCheckoutType] = useState('Registered');
    const [form, setForm] = useState({
        customerId: 'c1',
        studentId: 's1',
        shippingMethod: 'Standard',
        paymentMethod: 'UPI',
        shippingAddress: {
            line1: 'Flat 203, Jubilee Hills',
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500033',
        },
        billingAddress: {
            line1: 'Flat 203, Jubilee Hills',
            city: 'Hyderabad',
            state: 'Telangana',
            pincode: '500033',
        },
    });
    const [order, setOrder] = useState(null);
    const [paymentStatus, setPaymentStatus] = useState('');
    const [gatewayMessage, setGatewayMessage] = useState('');

    const paymentIcons = {
        UPI: '/assets/payment-upi.svg',
        'Credit Card': '/assets/payment-card.svg',
        'Debit Card': '/assets/payment-card.svg',
        Wallet: '/assets/payment-wallet.svg',
        'Net Banking': '/assets/payment-netbanking.svg',
        COD: '/assets/payment-cod.svg',
    };

    const checkout = async () => {
        setGatewayMessage(`Redirected to ${form.paymentMethod} gateway and returned with authorization.`);
        const payment = await apiSend('/api/v1/payments/authorize', 'POST', {
            method: form.paymentMethod,
            amount: 1000,
            shouldFail: false,
        });

        if (payment.status === 'FAILED') {
            setPaymentStatus('Payment failed, please retry.');
            return;
        }
        setPaymentStatus('Payment authorized successfully.');

        const created = await apiSend('/api/v1/checkout', 'POST', form);
        await apiSend(`/api/v1/invoices/${created.id}/email`, 'POST', { email: 'priya@example.com' });
        setOrder({ ...created, transaction: payment });
        setStep(6);
    };

    const updateAddress = (type, field, value) => {
        setForm({
            ...form,
            [type]: {
                ...form[type],
                [field]: value,
            },
        });
    };

    return (
        <section className="gold-theme page">
            <h2>Checkout</h2>
            <p>Step {step} of 6</p>
            <article className="card grid-2">
                <label>
                    Checkout Type
                    <select value={checkoutType} onChange={(e) => setCheckoutType(e.target.value)}>
                        <option>Registered</option>
                        <option>Guest</option>
                    </select>
                </label>
                <label>
                    Customer Id
                    <input value={form.customerId} onChange={(e) => setForm({ ...form, customerId: e.target.value })} />
                </label>
                <label>
                    Student Id
                    <input value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} />
                </label>
                <label>
                    Shipping Method
                    <select value={form.shippingMethod} onChange={(e) => setForm({ ...form, shippingMethod: e.target.value })}>
                        <option>Standard</option>
                        <option>Express</option>
                        <option>Same Day</option>
                    </select>
                </label>
                <label>
                    Payment Method
                    <select
                        value={form.paymentMethod}
                        onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                    >
                        <option>UPI</option>
                        <option>Credit Card</option>
                        <option>Debit Card</option>
                        <option>Wallet</option>
                        <option>Net Banking</option>
                        <option>COD</option>
                    </select>
                </label>
                <div>
                    <p>Selected Payment</p>
                    <img className="payment-icon" src={paymentIcons[form.paymentMethod]} alt={form.paymentMethod} />
                </div>
            </article>

            <article className="card top-gap">
                <h3>Supported Payment Modes</h3>
                <div className="payment-strip">
                    <img className="payment-icon" src="/assets/payment-upi.svg" alt="UPI" />
                    <img className="payment-icon" src="/assets/payment-card.svg" alt="Cards" />
                    <img className="payment-icon" src="/assets/payment-netbanking.svg" alt="Net Banking" />
                    <img className="payment-icon" src="/assets/payment-wallet.svg" alt="Wallet" />
                    <img className="payment-icon" src="/assets/payment-cod.svg" alt="COD" />
                </div>
            </article>

            <article className="card grid-2 top-gap">
                <h3 className="full-width">Shipping Address</h3>
                <label>Line 1<input value={form.shippingAddress.line1} onChange={(e) => updateAddress('shippingAddress', 'line1', e.target.value)} /></label>
                <label>City<input value={form.shippingAddress.city} onChange={(e) => updateAddress('shippingAddress', 'city', e.target.value)} /></label>
                <label>State<input value={form.shippingAddress.state} onChange={(e) => updateAddress('shippingAddress', 'state', e.target.value)} /></label>
                <label>Pincode<input value={form.shippingAddress.pincode} onChange={(e) => updateAddress('shippingAddress', 'pincode', e.target.value)} /></label>

                <h3 className="full-width">Billing Address</h3>
                <label>Line 1<input value={form.billingAddress.line1} onChange={(e) => updateAddress('billingAddress', 'line1', e.target.value)} /></label>
                <label>City<input value={form.billingAddress.city} onChange={(e) => updateAddress('billingAddress', 'city', e.target.value)} /></label>
                <label>State<input value={form.billingAddress.state} onChange={(e) => updateAddress('billingAddress', 'state', e.target.value)} /></label>
                <label>Pincode<input value={form.billingAddress.pincode} onChange={(e) => updateAddress('billingAddress', 'pincode', e.target.value)} /></label>
            </article>

            <article className="card top-gap">
                <h3>Order Review</h3>
                <p>Checkout Mode: {checkoutType}</p>
                <p>Customer: {form.customerId}</p>
                <p>Student: {form.studentId}</p>
                <p>Shipping: {form.shippingMethod}</p>
                <p>Payment: {form.paymentMethod}</p>
            </article>

            <div className="row top-gap">
                <button className="btn-secondary" disabled={step <= 1} onClick={() => setStep((prev) => prev - 1)}>Previous</button>
                <button className="btn-secondary" disabled={step >= 6} onClick={() => setStep((prev) => prev + 1)}>Next</button>
                <button className="btn-primary" onClick={checkout}>Place Order</button>
            </div>

            {gatewayMessage ? <article className="card top-gap"><p>{gatewayMessage}</p></article> : null}
            {paymentStatus ? <article className="card top-gap"><p>{paymentStatus}</p></article> : null}

            {order && (
                <article className="card top-gap">
                    <h3>Order Confirmed: {order.id}</h3>
                    <p>Status: {order.status}</p>
                    <p>Transaction: {order.transaction.id} ({order.transaction.status})</p>
                    <p>Invoice email triggered to customer.</p>
                </article>
            )}
        </section>
    );
}
