import { useEffect, useState } from 'react';
import { apiGet, apiSend } from '../services/api';

export default function ManagementPage() {
    const [products, setProducts] = useState([]);
    const [orders, setOrders] = useState([]);
    const [summary, setSummary] = useState(null);
    const [form, setForm] = useState({
        id: '',
        name: '',
        category: 'Bags',
        subcategory: 'Backpacks',
        price: 0,
        stock: 0,
        description: '',
    });

    const load = () => {
        apiGet('/api/v1/products?page=1&pageSize=50').then((result) => setProducts(result.items)).catch(console.error);
        apiGet('/api/v1/orders').then(setOrders).catch(console.error);
        apiGet('/api/v1/reports/summary').then(setSummary).catch(console.error);
    };

    useEffect(() => {
        load();
    }, []);

    const saveProduct = async () => {
        const payload = {
            ...form,
            price: Number(form.price),
            stock: Number(form.stock),
        };
        if (form.id) {
            await apiSend(`/api/v1/products/${form.id}`, 'PUT', payload);
        } else {
            await apiSend('/api/v1/products', 'POST', payload);
        }
        setForm({ id: '', name: '', category: 'Bags', subcategory: 'Backpacks', price: 0, stock: 0, description: '' });
        load();
    };

    const editProduct = (product) => {
        setForm({
            id: product.id,
            name: product.name,
            category: product.category,
            subcategory: product.subcategory,
            price: product.price,
            stock: product.stock,
            description: product.description,
        });
    };

    const deleteProduct = async (productId) => {
        await apiSend(`/api/v1/products/${productId}`, 'DELETE', {});
        load();
    };

    const processOrder = async (orderId, status) => {
        await apiSend(`/api/v1/orders/${orderId}/status`, 'PUT', { status });
        load();
    };

    return (
        <section className="gold-theme page">
            <h2>Management Portal</h2>
            <div className="grid-2">
                <article className="card">
                    <h3>Product Management</h3>
                    <p>Add / Edit / Delete / Bulk upload placeholder / Inventory management</p>
                    <div className="grid-2">
                        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
                        <label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} /></label>
                        <label>Subcategory<input value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })} /></label>
                        <label>Price<input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
                        <label>Stock<input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} /></label>
                        <label className="full-width">Description<input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></label>
                    </div>
                    <div className="row top-gap">
                        <button className="btn-primary" onClick={saveProduct}>{form.id ? 'Update Product' : 'Add Product'}</button>
                        <button className="btn-secondary" onClick={() => setForm({ id: '', name: '', category: 'Bags', subcategory: 'Backpacks', price: 0, stock: 0, description: '' })}>Reset</button>
                    </div>

                    {products.map((product) => (
                        <div key={product.id} className="row top-gap">
                            <p>{product.name} - Stock {product.stock}</p>
                            <button className="btn-secondary" onClick={() => editProduct(product)}>Edit</button>
                            <button className="btn-secondary" onClick={() => deleteProduct(product.id)}>Delete</button>
                        </div>
                    ))}
                </article>
                <article className="card">
                    <h3>Fulfillment Queue</h3>
                    {orders.map((order) => (
                        <div key={order.id} className="row top-gap">
                            <p>{order.id} - {order.status}</p>
                            <button className="btn-secondary" onClick={() => processOrder(order.id, 'Packed')}>Packed</button>
                            <button className="btn-secondary" onClick={() => processOrder(order.id, 'Shipped')}>Shipped</button>
                        </div>
                    ))}
                </article>
            </div>

            <article className="card top-gap">
                <h3>Reports</h3>
                <p>Sales: Rs. {summary ? summary.totalRevenue : 0}</p>
                <p>Orders: {summary ? summary.totalOrders : 0}</p>
                <p>Inventory SKU count: {products.length}</p>
                <p>Vendor report entries: {summary ? summary.vendorPerformance.length : 0}</p>
            </article>
        </section>
    );
}
