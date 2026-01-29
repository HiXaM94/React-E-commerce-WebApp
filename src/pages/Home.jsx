import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
    // Get only featured products for the home page
    const featuredProducts = products.filter(p => p.featured).slice(0, 4);

    return (
        <>
            <Hero />

            <section className="section container" style={{ paddingBottom: 'var(--space-3xl)' }}>
                <div className="section-header text-center">
                    <h2 className="section-title">Featured <span className="text-gradient">Collections</span></h2>
                    <p className="section-subtitle">Hand-picked items just for you</p>
                </div>

                <div className="product-grid">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="text-center" style={{ marginTop: 'var(--space-2xl)', marginBottom: 'var(--space-lg)' }}>
                    <Link to="/products" className="btn btn-primary btn-lg">
                        View All Products
                    </Link>
                </div>
            </section>
        </>
    );
};

export default Home;
