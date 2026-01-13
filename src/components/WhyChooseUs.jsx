import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const features = [
        {
            icon: '🌿',
            title: 'Authentic Ayurveda',
            description: 'Access to verified practitioners and authentic Ayurvedic treatments based on ancient wisdom.',
        },
        {
            icon: '👨‍⚕️',
            title: 'Expert Practitioners',
            description: 'Connect with certified Ayurvedic doctors and wellness experts for personalized guidance.',
        },
        {
            icon: '📱',
            title: 'Easy Consultations',
            description: 'Book appointments and get consultations from the comfort of your home, anytime.',
        },
        {
            icon: '🔒',
            title: 'Secure & Private',
            description: 'Your health data is protected with enterprise-grade security and complete privacy.',
        },
    ];

    return (
        <section className="why-choose-us section" id="about">
            <div className="container">
                <h2 className="section-title">Why Choose Us?</h2>
                <p className="section-subtitle">
                    Experience the perfect blend of traditional Ayurvedic wisdom and modern healthcare technology.
                </p>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h3 className="feature-title">{feature.title}</h3>
                            <p className="feature-description">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
