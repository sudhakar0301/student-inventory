import { Link } from 'react-router-dom';

const featured = [
    { name: 'Back to School Kits', subtitle: 'Curated essentials for every class.', cta: 'Explore kits', image: '/assets/product-backpack.svg' },
    { name: 'Growth & Health Range', subtitle: 'Nutrition and wellness support.', cta: 'See nutrition', image: '/assets/product-nutrition.svg' },
    { name: 'STEM Learning Packs', subtitle: 'Hands-on curiosity boosters.', cta: 'Start learning', image: '/assets/product-stem.svg' },
];

const testimonials = [
    { name: 'Nisha (Parent)', quote: 'We finally found one place for school, health, and learning products.' },
    { name: 'Mohan (Teacher)', quote: 'Student profile-based suggestions are very useful for our parents.' },
    { name: 'Arun (Operations)', quote: 'Offline order entry made walk-in billing much faster.' },
];

export default function LandingPage() {
    return (
        <section className="gold-theme page">
            <div className="hero-card">
                <img className="hero-image" src="/assets/hero-students.svg" alt="Student commerce hero" />
                <p className="eyebrow">Premium Student Essentials</p>
                <h2>Build Better School Journeys</h2>
                <p>
                    Discover products tailored to student age, class, and development needs.
                    Track orders, manage student profiles, and complete secure checkout.
                </p>
                <div className="hero-actions">
                    <Link to="/catalog" className="btn-primary">Shop Now</Link>
                    <Link to="/students" className="btn-secondary">Create Student Profile</Link>
                </div>
                <div className="row top-gap">
                    <input placeholder="Search products, classes, recommendations..." />
                    <button className="btn-primary">Search</button>
                </div>
            </div>

            <h3>Category Navigation</h3>
            <div className="pill-row">
                <span className="pill">Bags</span>
                <span className="pill">Nutrition</span>
                <span className="pill">Learning</span>
                <span className="pill">Uniform</span>
                <span className="pill">Stationery</span>
            </div>

            <h3>Featured Collections</h3>
            <div className="grid-3">
                {featured.map((item) => (
                    <article key={item.name} className="card">
                        <img className="card-image" src={item.image} alt={item.name} />
                        <h3>{item.name}</h3>
                        <p>{item.subtitle}</p>
                        <button className="btn-secondary">{item.cta}</button>
                    </article>
                ))}
            </div>

            <h3>Student-Focused Recommendations</h3>
            <div className="grid-3">
                <article className="card">
                    <h4>Class 1-3</h4>
                    <p>Lightweight bags, activity boxes, confidence boosters.</p>
                </article>
                <article className="card">
                    <h4>Class 4-7</h4>
                    <p>STEM kits, posture support, exam nutrition bundles.</p>
                </article>
                <article className="card">
                    <h4>Class 8-10</h4>
                    <p>Advanced learning packs, planner sets, performance supplements.</p>
                </article>
            </div>

            <h3>Trust Indicators</h3>
            <div className="grid-3">
                <article className="card"><strong>10,000+</strong><p>Families served</p></article>
                <article className="card"><strong>98.2%</strong><p>On-time fulfillment</p></article>
                <article className="card"><strong>24x7</strong><p>Order and support tracking</p></article>
            </div>

            <h3>Testimonials</h3>
            <div className="grid-3">
                {testimonials.map((item) => (
                    <article key={item.name} className="card">
                        <p>"{item.quote}"</p>
                        <p><strong>{item.name}</strong></p>
                    </article>
                ))}
            </div>

            <div className="hero-card top-gap">
                <h3>Ready to build a smarter student shopping journey?</h3>
                <div className="hero-actions">
                    <Link to="/customer" className="btn-primary">Register Customer</Link>
                    <Link to="/management" className="btn-secondary">Go To Operations</Link>
                </div>
            </div>
        </section>
    );
}
