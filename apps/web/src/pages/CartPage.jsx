import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet, apiSend } from '../services/api';

export default function CartPage() {
    const [cart, setCart] = useState(null);
    const [coupon, setCoupon] = useState('');

    const loadCart = () => apiGet('/api/v1/cart/c1').then(setCart).catch(console.error);

    useEffect(() => {
        loadCart();
    }, []);

    const updateQty = async (productId, quantity) => {
        await apiSend('/api/v1/cart/update', 'PUT', { productId, quantity: Number(quantity) });
        loadCart();
    };

    const applyCoupon = async () => {
        await apiSend('/api/v1/cart/coupon', 'POST', { code: coupon });
        loadCart();
    };

    const removeItem = async (productId) => {
        await apiSend(`/api/v1/cart/remove/${productId}`, 'DELETE', {});
        loadCart();
    };

    const saveForLater = async (productId) => {
        await apiSend('/api/v1/cart/save-for-later', 'POST', { productId });
        loadCart();
    };

    const moveToCart = async (productId) => {
        await apiSend('/api/v1/cart/move-to-cart', 'POST', { productId });
        loadCart();
    };

    if (!cart) {
        return <p className="page">Loading cart...</p>;
    }

    return (
        <section className="gold-theme page">
            <h2>Cart</h2>
            {cart.items.map((item) => (
                <article className="card row" key={item.productId}>
                    <div>
                        <h3>{item.product.name}</h3>
                        <p>Rs. {item.product.price}</p>
                    </div>
                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(event) => updateQty(item.productId, event.target.value)}
                    />
                    <button className="btn-secondary" onClick={() => saveForLater(item.productId)}>Save for later</button>
                    <button className="btn-secondary" onClick={() => removeItem(item.productId)}>Remove</button>
                </article>
            ))}

            <h3>Saved For Later</h3>
            {(cart.savedForLater || []).length === 0 ? <p>No saved items</p> : null}
            {(cart.savedForLater || []).map((item) => (
                <article className="card row" key={item.productId}>
                    <p>{item.product ? item.product.name : item.productId}</p>
                    <button className="btn-secondary" onClick={() => moveToCart(item.productId)}>Move to cart</button>
                </article>
            ))}

            <article className="card">
                <h3>Cart Summary</h3>
                <p>Subtotal: Rs. {cart.subtotal}</p>
                <p>Tax: Rs. {cart.tax}</p>
                <p>Shipping: Rs. {cart.shipping}</p>
                <p>Discount: Rs. {cart.discount}</p>
                <h3>Total: Rs. {cart.total}</h3>
                <div className="row">
                    <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Coupon code" />
                    <button className="btn-secondary" onClick={applyCoupon}>Apply</button>
                    <Link className="btn-primary" to="/checkout">Proceed to Checkout</Link>
                </div>
            </article>
        </section>
    );
}
