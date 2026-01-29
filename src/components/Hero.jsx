import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-background">
                <div className="hero-blob blob-1"></div>
                <div className="hero-blob blob-2"></div>
            </div>

            <div className="container hero-container">
                <div className="hero-content animate-fade-in">
                    <span className="hero-badge">New Collection 2026</span>
                    <h1 className="hero-title">
                        Elevate Your <br />
                        <span className="text-gradient">Lifestyle</span>
                    </h1>
                    <p className="hero-subtitle">
                        Discover our curated collection of premium products designed to enhance your everyday life. Quality, style, and innovation in every detail.
                    </p>
                    <div className="hero-actions">
                        <a href="#products" className="btn btn-primary btn-lg">
                            Shop Now
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </a>
                        <a href="#about" className="btn btn-outline btn-lg">
                            Learn More
                        </a>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-value">12k+</span>
                            <span className="stat-label">Happy Customers</span>
                        </div>
                        <div className="stat-separator"></div>
                        <div className="stat-item">
                            <span className="stat-value">100%</span>
                            <span className="stat-label">Quality Assured</span>
                        </div>
                        <div className="stat-separator"></div>
                        <div className="stat-item">
                            <span className="stat-value">4.9</span>
                            <span className="stat-label">Average Rating</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual animate-slide-in">
                    <img
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80"
                        alt="Fashion Lifestyle"
                        className="hero-image main-image"
                    />
                    <div className="floating-card card-1">
                        <div className="card-icon">⚡</div>
                        <div className="card-text">
                            <span className="card-title">Fast Shipping</span>
                            <span className="card-sub">2-3 business days</span>
                        </div>
                    </div>
                    <div className="floating-card card-2">
                        <div className="card-icon">🛡️</div>
                        <div className="card-text">
                            <span className="card-title">Secure Check</span>
                            <span className="card-sub">100% Protected</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
