import './Newsletter.css';

const Newsletter = () => {
    return (
        <section className="newsletter">
            <div className="container">
                <div className="newsletter-content">
                    <div className="newsletter-image">
                        <img 
                            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop" 
                            alt="Ayurvedic Herbs" 
                            className="newsletter-img"
                        />
                    </div>
                    <div className="newsletter-text">
                        <span className="newsletter-badge">Stay Updated</span>
                        <h2 className="newsletter-title">Early Summer</h2>
                        <p className="newsletter-description">
                            Subscribe to our newsletter and get the latest Ayurvedic tips, seasonal wellness advice, and exclusive offers delivered straight to your inbox.
                        </p>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <div className="form-group">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="newsletter-input"
                                    required
                                />
                                <button type="submit" className="btn btn-primary newsletter-btn">
                                    Subscribe
                                </button>
                            </div>
                            <p className="form-note">
                                By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
