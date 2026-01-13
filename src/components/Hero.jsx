import './Hero.css';

const Hero = () => {
    return (
        <section className="hero" id="home">
            <div className="hero-bg-decoration"></div>

            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-greeting">Namaste, Welcome to Amrutam</p>

                    <h1 className="hero-title">
                        Join Amrutam – <span className="hero-title-highlight">Grow Your Practice</span>
                    </h1>

                    <p className="hero-description">
                        Connect with more patients, set your own schedule,
                        and grow your Ayurvedic practice effortlessly.
                    </p>

                    <a href="#join" className="btn btn-primary hero-btn">
                        Join Now
                    </a>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-number">500+</span>
                            <span className="stat-label">Average Active<br />Users</span>
                        </div>
                        <div className="stat-divider"></div>
                        <div className="stat-item">
                            <span className="stat-number">40+</span>
                            <span className="stat-label">Average daily<br />free calls</span>
                        </div>
                    </div>
                </div>

                <div className="hero-image">
                    <div className="hero-image-container">
                        <img 
                            src="/images/hero-doctors.png" 
                            alt="Ayurvedic Doctors Team" 
                            className="hero-main-image"
                            onError={(e) => {
                                e.target.src = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop";
                            }}
                        />

                        {/* Floating Icons */}
                        <div className="hero-floating-icon hero-icon-1">
                            <span>🧘</span>
                        </div>
                        <div className="hero-floating-icon hero-icon-2">
                            <span>🌿</span>
                        </div>
                        <div className="hero-floating-icon hero-icon-3">
                            <span>🛒</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
