import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiGet, apiSend } from '../services/api';

export default function CatalogPage() {
    const [products, setProducts] = useState([]);
    const [total, setTotal] = useState(0);
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState('');
    const [subcategory, setSubcategory] = useState('');
    const [sort, setSort] = useState('');
    const [page, setPage] = useState(1);

    const loadProducts = () => {
        const params = new URLSearchParams({
            q: query,
            category,
            subcategory,
            sort,
            page: String(page),
            pageSize: '6',
        });
        apiGet(`/api/v1/products?${params.toString()}`)
            .then((result) => {
                setProducts(result.items);
                setTotal(result.total);
            })
            .catch(console.error);
    };

    useEffect(() => {
        loadProducts();
    }, [page]);

    const applyFilters = () => {
        setPage(1);
        loadProducts();
    };

    const addToCart = async (productId) => {
        await apiSend('/api/v1/cart/add', 'POST', { productId, quantity: 1 });
        alert('Added to cart');
    };

    return (
        <section className="gold-theme page">
            <h2>Product Catalog</h2>
            <article className="card grid-2">
                <label>
                    Search
                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product name" />
                </label>
                <label>
                    Category
                    <select value={category} onChange={(event) => setCategory(event.target.value)}>
                        <option value="">All</option>
                        <option value="Bags">Bags</option>
                        <option value="Nutrition">Nutrition</option>
                        <option value="Learning">Learning</option>
                    </select>
                </label>
                <label>
                    Subcategory
                    <select value={subcategory} onChange={(event) => setSubcategory(event.target.value)}>
                        <option value="">All</option>
                        <option value="Backpacks">Backpacks</option>
                        <option value="Supplements">Supplements</option>
                        <option value="STEM Kits">STEM Kits</option>
                    </select>
                </label>
                <label>
                    Sort
                    <select value={sort} onChange={(event) => setSort(event.target.value)}>
                        <option value="">Default</option>
                        <option value="price-asc">Price Low to High</option>
                        <option value="price-desc">Price High to Low</option>
                    </select>
                </label>
                <div className="row full-width">
                    <button className="btn-primary" onClick={applyFilters}>Apply Filters</button>
                </div>
            </article>

            <div className="grid-3">
                {products.map((product) => (
                    <article key={product.id} className="card">
                        <img className="card-image" src={product.images?.[0] || '/assets/product-backpack.svg'} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p>{product.description}</p>
                        <p>Category: {product.category} / {product.subcategory}</p>
                        <p>Price: Rs. {product.price}</p>
                        <p>Stock: {product.stock}</p>
                        <div className="row">
                            <Link to={`/product/${product.id}`} className="btn-secondary">Details</Link>
                            <button className="btn-primary" onClick={() => addToCart(product.id)}>Add</button>
                        </div>
                    </article>
                ))}
            </div>

            <article className="card row top-gap">
                <p>Showing page {page} of {Math.max(1, Math.ceil(total / 6))}</p>
                <button className="btn-secondary" disabled={page <= 1} onClick={() => setPage((prev) => prev - 1)}>Prev</button>
                <button
                    className="btn-secondary"
                    disabled={page >= Math.ceil(total / 6)}
                    onClick={() => setPage((prev) => prev + 1)}
                >
                    Next
                </button>
            </article>
        </section>
    );
}
