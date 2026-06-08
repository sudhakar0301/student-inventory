import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { apiGet, apiSend } from '../services/api';

export default function ProductDetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);

    useEffect(() => {
        apiGet(`/api/v1/products/${id}`).then(setProduct).catch(console.error);
    }, [id]);

    const add = async () => {
        await apiSend('/api/v1/cart/add', 'POST', { productId: id, quantity: 1 });
        alert('Added to cart');
    };

    const buyNow = async () => {
        await add();
        navigate('/checkout');
    };

    const addToWishlist = async () => {
        await apiSend('/api/v1/wishlist/add', 'POST', { customerId: 'c1', productId: id });
        alert('Added to wishlist');
    };

    if (!product) {
        return <p className="page">Loading product...</p>;
    }

    return (
        <section className="gold-theme page">
            <article className="card grid-2">
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.description}</p>
                    <p>Price: Rs. {product.price}</p>
                    <p>Stock: {product.stock}</p>
                    <p>Rating: {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</p>
                    <div className="row">
                        <button className="btn-primary" onClick={add}>Add to Cart</button>
                        <button className="btn-secondary" onClick={buyNow}>Buy Now</button>
                        <button className="btn-secondary" onClick={addToWishlist}>Wishlist</button>
                    </div>
                </div>
                <div>
                    <h3>Image Gallery</h3>
                    <div className="grid-2">
                        {(product.images || []).map((image, index) => (
                            <article key={image} className="card">
                                <img className="gallery-image" src={image} alt={`${product.name} ${index + 1}`} />
                            </article>
                        ))}
                    </div>
                </div>
            </article>

            <article className="card top-gap">
                <h3>Specifications</h3>
                <ul>
                    {(product.specifications || []).map((spec) => (
                        <li key={spec}>{spec}</li>
                    ))}
                </ul>
            </article>

            <article className="card top-gap">
                <h3>Reviews and Ratings</h3>
                {(product.reviews || []).map((review) => (
                    <p key={review.id}>{review.by}: {review.rating}/5 - {review.comment}</p>
                ))}
            </article>

            <h3>Suggested Products</h3>
            <div className="grid-3">
                {product.related.map((item) => (
                    <article key={item.id} className="card">
                        <img className="card-image" src={item.images?.[0] || '/assets/product-backpack.svg'} alt={item.name} />
                        <h4>{item.name}</h4>
                        <p>Rs. {item.price}</p>
                    </article>
                ))}
            </div>

            <h3>Frequently Bought Together</h3>
            <div className="grid-3">
                {(product.frequentlyBoughtTogether || []).map((item) => (
                    <article key={item.id} className="card">
                        <img className="card-image" src={item.images?.[0] || '/assets/product-backpack.svg'} alt={item.name} />
                        <h4>{item.name}</h4>
                        <p>Rs. {item.price}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
