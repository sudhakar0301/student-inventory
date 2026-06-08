import { useEffect, useState } from 'react';
import { apiGet } from '../services/api';

export default function ReportsPage() {
    const [summary, setSummary] = useState(null);

    useEffect(() => {
        apiGet('/api/v1/reports/summary').then(setSummary).catch(console.error);
    }, []);

    return (
        <section className="gold-theme page">
            <h2>Reporting and Analytics</h2>
            <div className="grid-3">
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-orders.svg" alt="Total Orders" />
                    <h3>Total Orders</h3>
                    <p>{summary?.totalOrders || 0}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-revenue.svg" alt="Total Revenue" />
                    <h3>Total Revenue</h3>
                    <p>Rs. {summary?.totalRevenue || 0}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-customers.svg" alt="Active Customers" />
                    <h3>Active Customers</h3>
                    <p>{summary?.activeCustomers || 0}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-students.svg" alt="Active Students" />
                    <h3>Active Students</h3>
                    <p>{summary?.activeStudents || 0}</p>
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/product-stem.svg" alt="Top Products" />
                    <h3>Top Products</h3>
                    {(summary?.topProducts || []).map((item) => (
                        <p key={item.id}>{item.name}</p>
                    ))}
                </article>
                <article className="card">
                    <img className="metric-icon" src="/assets/icon-vendors.svg" alt="Vendor Performance" />
                    <h3>Vendor Performance</h3>
                    {(summary?.vendorPerformance || []).map((item) => (
                        <p key={item.id}>{item.name}: {item.performanceScore}</p>
                    ))}
                </article>
            </div>

            <article className="card top-gap">
                <h3>Report Library</h3>
                <p>Sales Reports</p>
                <p>Order Reports</p>
                <p>Customer Reports</p>
                <p>Student Reports</p>
                <p>Vendor Reports</p>
                <p>Inventory Reports</p>
                <p>Revenue Reports</p>
            </article>
        </section>
    );
}
