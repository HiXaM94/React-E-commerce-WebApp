import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import './Checkout.css';

const Checkout = () => {
    const { items, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1); // 1: Info, 2: Payment, 3: Success
    const [isProcessing, setIsProcessing] = useState(false);

    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiry: '',
        cvc: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (step === 1) {
            setStep(2);
        } else {
            setIsProcessing(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            setIsProcessing(false);
            clearCart();
            setStep(3);
        }
    };

    if (items.length === 0 && step !== 3) {
        return (
            <div className="container text-center" style={{ padding: '100px 0' }}>
                <h2>Your cart is empty</h2>
                <p>Add some items to checkout</p>
                <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}>
                    Browse Products
                </Link>
            </div>
        );
    }

    if (step === 3) {
        return (
            <div className="container success-container animate-fade-in">
                <div className="success-icon">🎉</div>
                <h1>Order Confirmed!</h1>
                <p>Thank you for your purchase, {formData.firstName}!</p>
                <p className="text-muted">Order #ORD-{Math.floor(Math.random() * 10000)} has been placed successfully.</p>
                <Link to="/" className="btn btn-primary btn-lg">
                    Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="checkout-page container">
            <div className="checkout-steps">
                <div className={`step ${step >= 1 ? 'active' : ''}`}>
                    <span className="step-number">1</span>
                    <span>Shipping</span>
                </div>
                <div className="step-line"></div>
                <div className={`step ${step >= 2 ? 'active' : ''}`}>
                    <span className="step-number">2</span>
                    <span>Payment</span>
                </div>
                <div className="step-line"></div>
                <div className={`step ${step >= 3 ? 'active' : ''}`}>
                    <span className="step-number">3</span>
                    <span>Confirmation</span>
                </div>
            </div>

            <div className="checkout-grid">
                {/* Form Section */}
                <div className="checkout-form-container animate-slide-in">
                    <form onSubmit={handleSubmit}>
                        {step === 1 ? (
                            <div className="form-section">
                                <h3 className="form-title">Shipping Information</h3>
                                <div className="form-row">
                                    <div className="input-group">
                                        <label className="input-label">First Name</label>
                                        <input
                                            required
                                            name="firstName"
                                            className="input"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">Last Name</label>
                                        <input
                                            required
                                            name="lastName"
                                            className="input"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        className="input"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="input-group">
                                    <label className="input-label">Street Address</label>
                                    <input
                                        required
                                        name="address"
                                        className="input"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="input-group">
                                        <label className="input-label">City</label>
                                        <input
                                            required
                                            name="city"
                                            className="input"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">ZIP Code</label>
                                        <input
                                            required
                                            name="zip"
                                            className="input"
                                            value={formData.zip}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="form-section animate-fade-in">
                                <h3 className="form-title">Payment Details</h3>
                                <div className="input-group">
                                    <label className="input-label">Card Number</label>
                                    <input
                                        required
                                        placeholder="0000 0000 0000 0000"
                                        name="cardNumber"
                                        className="input"
                                        value={formData.cardNumber}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="input-group">
                                        <label className="input-label">Expiry Date</label>
                                        <input
                                            required
                                            placeholder="MM/YY"
                                            name="expiry"
                                            className="input"
                                            value={formData.expiry}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="input-group">
                                        <label className="input-label">CVC</label>
                                        <input
                                            required
                                            placeholder="123"
                                            name="cvc"
                                            className="input"
                                            value={formData.cvc}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="form-actions" style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                            {step === 2 && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setStep(1)}
                                    disabled={isProcessing}
                                >
                                    Back
                                </button>
                            )}
                            <button
                                type="submit"
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                disabled={isProcessing}
                            >
                                {isProcessing ? (
                                    <>Processing <span className="spinner"></span></>
                                ) : (
                                    step === 1 ? 'Continue to Payment' : 'Complete Order'
                                )}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Order Summary */}
                <div className="order-summary">
                    <h3 className="form-title">Order Summary</h3>
                    <div className="summary-items">
                        {items.map(item => (
                            <div key={item.id} className="summary-item">
                                <img src={item.image} alt={item.name} className="summary-img" />
                                <div className="summary-details">
                                    <h4>{item.name}</h4>
                                    <p>Qty: {item.quantity} × ${item.price}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="summary-total">
                        <div className="row">
                            <span>Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="row">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="row final">
                            <span>Total</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
