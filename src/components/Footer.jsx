import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer" id="contact">
            <div className="container">
                <div className="footer-content">
                    {/* Brand */}
                    <div className="footer-brand">
                        <div className="logo">
                            <span className="logo-icon">🛍️</span>
                            <span className="logo-text">
                                <span className="text-gradient">Luxe</span>Shop
                            </span>
                        </div>
                        <p className="footer-description">
                            Elevating your lifestyle with premium products, curated categories, and exceptional quality. Experience the difference today.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-link" aria-label="Twitter">Twitter</a>
                            <a href="#" className="social-link" aria-label="Instagram">Instagram</a>
                            <a href="#" className="social-link" aria-label="Facebook">Facebook</a>
                            <a href="#" className="social-link" aria-label="LinkedIn">LinkedIn</a>
                        </div>
                    </div>

                    {/* Links */}
                    <div className="footer-links">
                        <h4 className="footer-heading">Shop</h4>
                        <ul>
                            <li><a href="#">New Arrivals</a></li>
                            <li><a href="#">Best Sellers</a></li>
                            <li><a href="#">Electronics</a></li>
                            <li><a href="#">Fashion</a></li>
                            <li><a href="#">Home & Living</a></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4 className="footer-heading">Support</h4>
                        <ul>
                            <li><a href="#">Help Center</a></li>
                            <li><a href="#">Order Status</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-newsletter">
                        <h4 className="footer-heading">Stay Updated</h4>
                        <p>Subscribe to our newsletter for exclusive offers and updates.</p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="input"
                                required
                            />
                            <button type="submit" className="btn btn-primary">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} LuxeShop. All rights reserved.</p>
                    <div className="footer-legal">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
