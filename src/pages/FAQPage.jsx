import { useState } from 'react';
import { Link } from 'react-router-dom';
import './FAQPage.css';

const FAQPage = () => {
    const [activeCategory, setActiveCategory] = useState('consultation');
    const [openIndex, setOpenIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(6);

    const categories = [
        { id: 'consultation', label: 'Consultation' },
        { id: 'wallet', label: 'Wallet' },
        { id: 'forum', label: 'Forum' },
        { id: 'shop', label: 'Shop' },
    ];

    const faqData = {
        consultation: [
            {
                question: 'What types of consultations are available?',
                answer: 'We provide three types of consultations – video, instant call and chat consultation.',
            },
            {
                question: 'Can I get refund for the wallet money?',
                answer: 'Yes, you can request a refund for unused wallet balance. The refund will be processed within 7-10 business days to your original payment method.',
            },
            {
                question: 'What is the Amrutam Forum?',
                answer: 'The Amrutam Forum is a community platform where Ayurvedic practitioners can engage with patients, answer questions, and share deeper Ayurvedic wisdom.',
            },
            {
                question: 'Can I pause the audio consultation?',
                answer: 'Audio consultations cannot be paused once started. However, you can end the consultation and schedule a new one if needed.',
            },
            {
                question: 'Is there a minimum duration for an audio consultation?',
                answer: 'Yes, the minimum duration for an audio consultation is 5 minutes. You can extend the consultation based on patient needs.',
            },
            {
                question: 'How do I schedule a video consultation?',
                answer: 'You can schedule a video consultation through the app by selecting your available time slots and the patient can book accordingly.',
            },
            {
                question: 'What happens if a patient misses their consultation?',
                answer: 'If a patient misses their scheduled consultation, they can reschedule within 24 hours at no additional cost.',
            },
            {
                question: 'Can patients leave reviews after consultation?',
                answer: 'Yes, patients can leave ratings and reviews after each consultation which helps build your reputation on the platform.',
            },
        ],
        wallet: [
            {
                question: 'How do I withdraw money from my wallet?',
                answer: 'You can withdraw money from your Amrutam Wallet through the app. Go to Wallet > Withdraw and enter the amount you wish to withdraw.',
            },
            {
                question: 'What is the minimum withdrawal amount?',
                answer: 'The minimum withdrawal amount is ₹500. Withdrawals are processed within 2-3 business days.',
            },
            {
                question: 'Are there any withdrawal fees?',
                answer: 'No, there are no withdrawal fees. You receive 100% of your earnings.',
            },
        ],
        forum: [
            {
                question: 'How do I participate in the Forum?',
                answer: 'You can participate by answering patient questions, posting articles, and engaging with the community through the Forum section in the app.',
            },
            {
                question: 'Can I share my Ayurvedic knowledge?',
                answer: 'Yes! The Thoughts section allows you to share deeper Ayurvedic wisdom, articles, and insights with the community.',
            },
        ],
        shop: [
            {
                question: 'Can I recommend products to patients?',
                answer: 'Yes, you can recommend Amrutam products to your patients during consultations. You earn a commission on each sale.',
            },
            {
                question: 'How do I track product recommendations?',
                answer: 'You can track all your product recommendations and commissions through the dashboard in the app.',
            },
        ],
    };

    const currentFAQs = faqData[activeCategory] || [];
    const filteredFAQs = searchQuery
        ? currentFAQs.filter(faq =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : currentFAQs;

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleLoadMore = () => {
        setVisibleCount(prev => prev + 4);
    };

    return (
        <div className="faq-page">
            {/* Navbar */}
            <nav className="faq-navbar">
                <div className="container faq-navbar-container">
                    <div className="faq-navbar-left">
                        <a href="tel:+919826352321" className="phone-link">
                            📞 +91 9826352321
                        </a>
                    </div>

                    <Link to="/" className="faq-logo">
                        AMRUTAM
                    </Link>

                    <div className="faq-navbar-links">
                        <Link to="/">Home</Link>
                        <a href="#">Find Doctors</a>
                        <a href="#">Lab Tests</a>
                        <a href="#">Shop</a>
                        <a href="#">Forum</a>
                        <a href="#">About Us</a>
                    </div>

                    <div className="faq-navbar-icons">
                        <span className="nav-icon">🔍</span>
                        <span className="nav-icon">🛒</span>
                        <span className="nav-icon">👤</span>
                        <span className="nav-icon">⚙️</span>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="faq-hero">
                <div className="faq-hero-bg">
                    <div className="leaf-left"></div>
                    <div className="leaf-right"></div>
                </div>
                <div className="container">
                    <h1 className="faq-hero-title">FAQ</h1>
                    <div className="faq-search">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search for any queries that you have"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>
            </section>

            {/* FAQ Content */}
            <section className="faq-content">
                <div className="container">
                    {/* Category Tabs */}
                    <div className="faq-tabs">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                className={`faq-tab ${activeCategory === cat.id ? 'active' : ''}`}
                                onClick={() => {
                                    setActiveCategory(cat.id);
                                    setOpenIndex(0);
                                    setVisibleCount(6);
                                }}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* FAQ List */}
                    <div className="faq-list">
                        {filteredFAQs.slice(0, visibleCount).map((faq, index) => (
                            <div
                                key={index}
                                className={`faq-item ${openIndex === index ? 'open' : ''}`}
                            >
                                <button
                                    className="faq-question"
                                    onClick={() => toggleFAQ(index)}
                                >
                                    <span>{faq.question}</span>
                                    <span className="faq-chevron">
                                        ▼
                                    </span>
                                </button>
                                <div className="faq-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Load More */}
                    {visibleCount < filteredFAQs.length && (
                        <div className="faq-load-more">
                            <button className="load-more-btn" onClick={handleLoadMore}>
                                Load More <span>›</span>
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Download App Section */}
            <section className="faq-download">
                <div className="container faq-download-container">
                    <div className="faq-download-content">
                        <h2>Download Amrutam Ayurveda App Now</h2>
                        <p>
                            The Amrutam Ayurveda App is your one-stop app for all things Ayurveda!
                            Apart from mimicking the website, the app has added benefits
                        </p>

                        <div className="faq-download-features">
                            <div className="download-feature-item">
                                <span className="feature-icon">💊</span>
                                <span>Access To Prescriptions</span>
                            </div>
                            <div className="download-feature-item">
                                <span className="feature-icon">📊</span>
                                <span>Track Health Efficiently</span>
                            </div>
                            <div className="download-feature-item">
                                <span className="feature-icon">💬</span>
                                <span>Direct Chat With Doctors</span>
                            </div>
                            <div className="download-feature-item">
                                <span className="feature-icon">🔔</span>
                                <span>In-App Reminders For Consultations</span>
                            </div>
                        </div>

                        <div className="faq-store-buttons">
                            <a href="#" className="store-btn google">
                                <span>▶️</span>
                                <div>
                                    <small>GET IT ON</small>
                                    <strong>Google Play</strong>
                                </div>
                            </a>
                            <a href="#" className="store-btn apple">
                                <span>🍎</span>
                                <div>
                                    <small>Download on the</small>
                                    <strong>App Store</strong>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="faq-download-visual">
                        <div className="engagement-card">
                            <span className="engagement-label">Engagement Time</span>
                            <span className="engagement-value">6m 33s</span>
                            <div className="engagement-graph"></div>
                        </div>
                        <div className="phone-mockup-faq">
                            <img 
                                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=600&fit=crop" 
                                alt="Amrutam App" 
                                className="phone-screen-faq"
                            />
                        </div>
                        <div className="downloads-card">
                            <div className="downloads-avatar">👩‍⚕️</div>
                            <span className="downloads-count">10K+</span>
                            <span className="downloads-label">Downloads</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="faq-footer">
                <div className="container faq-footer-content">
                    <div className="faq-footer-contact">
                        <h4>Get in touch</h4>
                        <p><a href="mailto:support@amrutam.global">support@amrutam.global</a></p>
                        <p>
                            Amrutam Pharmaceuticals Pvt Ltd.,<br />
                            chitragupt ganj, Nai Sadak, Lashkar,<br />
                            Gwalior – 474001
                        </p>
                        <p>+91 9713171999</p>
                        <div className="faq-footer-social">
                            <a href="#" className="social-icon-faq">f</a>
                            <a href="#" className="social-icon-faq">📷</a>
                            <a href="#" className="social-icon-faq">▶️</a>
                            <a href="#" className="social-icon-faq">🐦</a>
                            <a href="#" className="social-icon-faq">in</a>
                            <a href="#" className="social-icon-faq">P</a>
                        </div>
                    </div>

                    <div className="faq-footer-info">
                        <h4>Information</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Terms and Conditions</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Privacy Policy for Mobile Apps</a></li>
                            <li><a href="#">Shipping, return and cancellation Policy</a></li>
                            <li><a href="#">International Delivery</a></li>
                            <li><a href="#">For Businesses, Hotels, and Resorts</a></li>
                        </ul>
                    </div>

                    <div className="faq-footer-newsletter">
                        <h4>Subscribe to our Newsletter and join Amrutam Family today!</h4>
                        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                            <input type="email" placeholder="Your Email Address" />
                            <button type="submit">Subscribe</button>
                        </form>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default FAQPage;
