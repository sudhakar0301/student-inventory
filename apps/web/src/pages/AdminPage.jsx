import { useEffect, useState } from 'react';
import { apiGet, apiSend } from '../services/api';

export default function AdminPage() {
    const [orders, setOrders] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [summary, setSummary] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [students, setStudents] = useState([]);

    const load = () => {
        apiGet('/api/v1/orders').then(setOrders).catch(console.error);
        apiGet('/api/v1/vendors').then(setVendors).catch(console.error);
        apiGet('/api/v1/reports/summary').then(setSummary).catch(console.error);
        apiGet('/api/v1/customers').then(setCustomers).catch(console.error);
        apiGet('/api/v1/students').then(setStudents).catch(console.error);
    };

    useEffect(() => {
        load();
    }, []);

    const updateStatus = async (orderId, status) => {
        await apiSend(`/api/v1/orders/${orderId}/status`, 'PUT', { status });
        load();
    };

    const refundOrder = async (orderId) => {
        await apiSend('/api/v1/payments/refund', 'POST', {
            orderId,
            transactionId: 'txn1',
            amount: 500,
        });
        alert('Refund initiated');
    };

    return (
        <section className="gold-theme page">
            <h2>Admin Portal</h2>
            <div className="grid-3">
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-orders.svg" alt="Total Orders" />
                    <h3>Total Orders</h3>
                    <p>{orders.length}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-revenue.svg" alt="Revenue" />
                    <h3>Total Revenue (Demo)</h3>
                    <p>Rs. {summary ? summary.totalRevenue : 0}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-vendors.svg" alt="Vendors" />
                    <h3>Active Vendors</h3>
                    <p>{vendors.length}</p>
                </article>
            </div>

            <article className="card top-gap">
                <h3>Order Management</h3>
                {orders.map((order) => (
                    <div key={order.id} className="row top-gap">
                        <p>{order.id} - {order.status} - {order.source}</p>
                        <button className="btn-secondary" onClick={() => updateStatus(order.id, 'Processing')}>Processing</button>
                        <button className="btn-secondary" onClick={() => updateStatus(order.id, 'Shipped')}>Shipped</button>
                        <button className="btn-secondary" onClick={() => updateStatus(order.id, 'Delivered')}>Delivered</button>
                        <button className="btn-secondary" onClick={() => refundOrder(order.id)}>Refund</button>
                    </div>
                ))}
            </article>

            <article className="card top-gap">
                <h3>Profile and Analytics Snapshot</h3>
                <p>Active Customers: {summary ? summary.activeCustomers : '-'}</p>
                <p>Active Students: {summary ? summary.activeStudents : '-'}</p>
                <p>Top Products:</p>
                {(summary?.topProducts || []).map((item) => (
                    <p key={item.id}>{item.name}</p>
                ))}
            </article>

            <div className="grid-2 top-gap">
                <article className="card">
                    <h3>Customer Profiles</h3>
                    {customers.map((customer) => (
                        <p key={customer.id}>{customer.name} | {customer.email} | {customer.phone}</p>
                    ))}
                </article>
                <article className="card">
                    <h3>Student Profiles</h3>
                    {students.map((student) => (
                        <p key={student.id}>{student.name} | Class {student.classGrade} | {student.schoolName}</p>
                    ))}
                </article>
            </div>
        </section>
    );
}
