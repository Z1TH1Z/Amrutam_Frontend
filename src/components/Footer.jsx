import './Footer.css';

const Footer = () => {
    const infoLinks = [
        { name: 'About Us', href: '#about' },
        { name: 'Terms and Conditions', href: '#terms' },
        { name: 'Privacy Policy', href: '#privacy' },
        { name: 'Privacy Policy for Mobile App', href: '#mobile-privacy' },
        { name: 'Shipping and Return Policy', href: '#shipping' },
        { name: 'International Delivery', href: '#international' },
        { name: 'For Business, Hotels and Resorts', href: '#business' },
    ];

    const socialLinks = [
        { name: 'Facebook', icon: 'f', href: '#' },
        { name: 'Instagram', icon: '📷', href: '#' },
        { name: 'YouTube', icon: '▶️', href: '#' },
        { name: 'Twitter', icon: '🐦', href: '#' },
        { name: 'LinkedIn', icon: 'in', href: '#' },
        { name: 'Pinterest', icon: 'P', href: '#' },
    ];

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <a href="#home" className="footer-logo">
                            <span className="footer-logo-text">AMRUTAM</span>
                        </a>

                        <h3 className="footer-contact-title">Get in touch</h3>
                        <div className="footer-contact-info">
                            <p><a href="mailto:support@amrutam.global">support@amrutam.global</a></p>
                            <p>
                                Amrutam Pharmaceuticals Pvt Ltd.,<br />
                                chitragupt ganj, Nai Sadak, Lashkar,<br />
                                Gwalior – 474001
                            </p>
                            <p><a href="tel:+919713171999">+91 9713171999</a></p>
                        </div>
                    </div>

                    <div className="footer-links-column">
                        <h4 className="footer-links-title">Information</h4>
                        <ul className="footer-links-list">
                            {infoLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.href}>{link.name}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer-social-column">
                        <h4 className="footer-links-title">Follow Us</h4>
                        <div className="footer-social">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="social-link"
                                    aria-label={social.name}
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
