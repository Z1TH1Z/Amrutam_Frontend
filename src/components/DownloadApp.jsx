import './DownloadApp.css';

const DownloadApp = () => {
    const features = [
        { icon: '🌿', text: 'Build Trust and Community with Forum' },
        { icon: '💰', text: 'Earn More with Pay Per Conversation' },
        { icon: '📞', text: 'Attract Patients with 5-Minute Free Call' },
        { icon: '💳', text: 'Instant Access to Your Earnings with Wallet' },
    ];

    return (
        <section className="download-app">
            <div className="container download-app-container">
                <div className="download-content">
                    <h2 className="download-title">
                        Get Started Today –<br />
                        Download the App Now!
                    </h2>

                    <p className="download-description">
                        Simplify consultations, manage patients, and grow your practice—all in one place.
                    </p>

                    <div className="download-features">
                        {features.map((feature, index) => (
                            <div key={index} className="download-feature">
                                <span className="download-feature-icon">{feature.icon}</span>
                                <span className="download-feature-text">{feature.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="download-buttons">
                        <a href="#" className="store-button google-play" aria-label="Get it on Google Play">
                            <div className="store-button-content">
                                <span className="store-icon">▶️</span>
                                <div className="store-text">
                                    <small>GET IT ON</small>
                                    <strong>Google Play</strong>
                                </div>
                            </div>
                        </a>
                        <a href="#" className="store-button app-store" aria-label="Download on App Store">
                            <div className="store-button-content">
                                <span className="store-icon">🍎</span>
                                <div className="store-text">
                                    <small>Download on the</small>
                                    <strong>App Store</strong>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>

                <div className="download-visual">
                    <img 
                        src="/images/download-app.png" 
                        alt="Download Amrutam App - Phone mockup with engagement and downloads" 
                        className="download-visual-image"
                        onError={(e) => {
                            e.target.style.display = 'none';
                            e.target.parentElement.innerHTML = `
                                <div class="floating-avatar avatar-1">
                                    <div class="image-placeholder avatar-placeholder">
                                        <span>👩‍⚕️</span>
                                    </div>
                                </div>
                                <div class="floating-avatar avatar-2">
                                    <div class="image-placeholder avatar-placeholder">
                                        <span>👨‍⚕️</span>
                                    </div>
                                </div>
                                <div class="floating-avatar avatar-3">
                                    <div class="image-placeholder avatar-placeholder">
                                        <span>👨‍⚕️</span>
                                    </div>
                                </div>
                                <div class="phone-mockup">
                                    <div class="phone-frame">
                                        <div class="phone-notch"></div>
                                        <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=800&fit=crop" alt="Amrutam App Interface" class="phone-screen" />
                                        <div class="phone-nav-bar">
                                            <span>🏠</span>
                                            <span class="active">📅</span>
                                            <span>👥</span>
                                            <span>⚙️</span>
                                            <span>💰</span>
                                        </div>
                                    </div>
                                </div>
                            `;
                        }}
                    />
                </div>
            </div>
        </section>
    );
};

export default DownloadApp;
