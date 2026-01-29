import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [isAdding, setIsAdding] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        addToCart(product);

        setTimeout(() => {
            setIsAdding(false);
        }, 1000);
    };

    return (
        <div className="product-card animate-fade-in">
            {/* Product Image */}
            <div className="product-image-wrapper">
                {!imageLoaded && (
                    <div className="image-skeleton"></div>
                )}
                <img
                    src={product.image}
                    alt={product.name}
                    className={`product-image ${imageLoaded ? 'loaded' : ''}`}
                    onLoad={() => setImageLoaded(true)}
                />

                {/* Badges */}
                <div className="product-badges">
                    {product.featured && (
                        <span className="badge badge-primary">Featured</span>
                    )}
                    {!product.inStock && (
                        <span className="badge badge-warning">Out of Stock</span>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="product-quick-actions">
                    <button className="quick-action-btn" aria-label="Add to wishlist">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button className="quick-action-btn" aria-label="Quick view">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="currentColor" strokeWidth="2" />
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                {/* Rating */}
                <div className="product-rating">
                    <div className="stars">
                        {[...Array(5)].map((_, i) => (
                            <span
                                key={i}
                                className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                            >
                                ★
                            </span>
                        ))}
                    </div>
                    <span className="rating-text">
                        {product.rating} ({product.reviews} reviews)
                    </span>
                </div>

                {/* Price & Action */}
                <div className="product-footer">
                    <div className="product-price">
                        <span className="price-currency">$</span>
                        <span className="price-amount">{product.price.toFixed(2)}</span>
                    </div>

                    <button
                        className={`btn btn-primary btn-sm ${isAdding ? 'adding' : ''}`}
                        onClick={handleAddToCart}
                        disabled={!product.inStock || isAdding}
                    >
                        {isAdding ? (
                            <>
                                <span className="spinner"></span>
                                Added!
                            </>
                        ) : (
                            <>
                                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                                    <path d="M1 1h3l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L19 6H5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                Add to Cart
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
