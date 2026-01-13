import { useState } from 'react';
import './ContactSidebar.css';

const ContactSidebar = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        onClose();
    };

    return (
        <>
            <div className={`sidebar-overlay ${isOpen ? 'active' : ''}`} onClick={onClose} />
            <div className={`contact-sidebar ${isOpen ? 'active' : ''}`}>
                <button className="sidebar-close" onClick={onClose} aria-label="Close sidebar">
                    ✕
                </button>

                <div className="sidebar-header">
                    <div className="sidebar-logo">
                        {/* Add logo image here */}
                        <span className="sidebar-logo-text">🌿 ChoooseLife</span>
                    </div>
                </div>

                <div className="sidebar-content">
                    <h2 className="sidebar-title">Get in Touch</h2>
                    <p className="sidebar-description">
                        Have questions? Fill out the form below and we'll get back to you shortly.
                    </p>

                    <form className="sidebar-form" onSubmit={handleSubmit}>
                        <div className="sidebar-form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="sidebar-form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="sidebar-form-group">
                            <label htmlFor="phone">Phone Number</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                placeholder="Enter your phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="sidebar-form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="How can we help you?"
                                rows="4"
                                value={formData.message}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="btn btn-primary sidebar-submit">
                            Send Message
                        </button>
                    </form>

                    <div className="sidebar-divider">
                        <span>OR</span>
                    </div>

                    <div className="sidebar-download">
                        <h3>Download Our App</h3>
                        <p>Get personalized Ayurvedic care right at your fingertips.</p>
                        <div className="sidebar-app-badges">
                            <a href="#" className="sidebar-badge">
                                <span>📱</span>
                                <div>
                                    <small>Download on</small>
                                    <strong>App Store</strong>
                                </div>
                            </a>
                            <a href="#" className="sidebar-badge">
                                <span>▶️</span>
                                <div>
                                    <small>Get it on</small>
                                    <strong>Google Play</strong>
                                </div>
                            </a>
                        </div>
                    </div>

                    <div className="sidebar-social">
                        <span className="social-icon">📘</span>
                        <span className="social-icon">🐦</span>
                        <span className="social-icon">📷</span>
                        <span className="social-icon">💼</span>
                        <span className="social-icon">▶️</span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactSidebar;
