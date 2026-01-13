import './TrustedBy.css';

const TrustedBy = () => {
    const partners = [
        { name: 'Partner 1', placeholder: 'Logo 1' },
        { name: 'Partner 2', placeholder: 'Logo 2' },
        { name: 'Partner 3', placeholder: 'Logo 3' },
        { name: 'Partner 4', placeholder: 'Logo 4' },
        { name: 'Partner 5', placeholder: 'Logo 5' },
        { name: 'Partner 6', placeholder: 'Logo 6' },
    ];

    return (
        <section className="trusted-by">
            <div className="container">
                <p className="trusted-by-label">Trusted by leading healthcare organizations</p>
                <div className="trusted-by-logos">
                    {partners.map((partner, index) => (
                        <div key={index} className="partner-logo">
                            <div className="logo-placeholder-small">
                                {/* Add partner logo here */}
                                <span>{partner.placeholder}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustedBy;
