import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = ({ isOpen, onClose }) => {
    const { items, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
    const navigate = useNavigate();

    if (!isOpen) return null;

    const handleCheckout = () => {
        onClose();
        navigate('/checkout');
    };

    return (
        <>
            {/* Backdrop */}
            <div className="cart-backdrop" onClick={onClose}></div>

            {/* Cart Panel */}
            <div className={`cart-panel ${isOpen ? 'open' : ''}`}>
                {/* Cart Header */}
                <div className="cart-header">
                    <h2 className="cart-title">
                        Shopping Cart
                        <span className="cart-count">({items.length} items)</span>
                    </h2>
                    <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>

                {/* Cart Content */}
                <div className="cart-content">
                    {items.length === 0 ? (
                        <div className="cart-empty">
                            <div className="empty-icon">🛒</div>
                            <h3>Your cart is empty</h3>
                            <p>Add some products to get started!</p>
                            <button className="btn btn-primary" onClick={onClose}>
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Cart Items */}
                            <div className="cart-items">
                                {items.map((item) => (
                                    <div key={item.id} className="cart-item animate-fade-in">
                                        <img src={item.image} alt={item.name} className="cart-item-image" />

                                        <div className="cart-item-info">
                                            <h4 className="cart-item-name">{item.name}</h4>
                                            <p className="cart-item-category">{item.category}</p>
                                            <p className="cart-item-price">${item.price.toFixed(2)}</p>
                                        </div>

                                        <div className="cart-item-actions">
                                            {/* Quantity Controls */}
                                            <div className="quantity-controls">
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    aria-label="Decrease quantity"
                                                >
                                                    −
                                                </button>
                                                <span className="quantity-value">{item.quantity}</span>
                                                <button
                                                    className="quantity-btn"
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    aria-label="Increase quantity"
                                                >
                                                    +
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                className="remove-btn"
                                                onClick={() => removeFromCart(item.id)}
                                                aria-label="Remove item"
                                            >
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                                    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Cart Footer */}
                            <div className="cart-footer">
                                <button className="btn btn-secondary" onClick={clearCart}>
                                    Clear Cart
                                </button>

                                <div className="cart-total">
                                    <span className="total-label">Total:</span>
                                    <span className="total-amount">${cartTotal.toFixed(2)}</span>
                                </div>

                                <button
                                    className="btn btn-primary btn-lg checkout-btn"
                                    onClick={handleCheckout}
                                >
                                    Proceed to Checkout
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                        <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
};

export default Cart;
