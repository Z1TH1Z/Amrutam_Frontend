import './Features.css';

const Features = () => {
    const features = [
        {
            title: 'Personalized Health Assessment',
            subtitle: 'Know Your Prakriti',
            description: 'Take our comprehensive Ayurvedic assessment to understand your unique body constitution (Prakriti) and get personalized recommendations tailored just for you.',
            image: 'Assessment Image',
            reverse: false,
        },
        {
            title: 'Connect with Practitioners',
            subtitle: 'Expert Guidance',
            description: 'Book consultations with certified Ayurvedic practitioners. Get expert advice on diet, lifestyle, and herbal remedies to achieve optimal health and wellness.',
            image: 'Practitioners Image',
            reverse: true,
        },
        {
            title: 'Track Your Progress',
            subtitle: 'Health Dashboard',
            description: 'Monitor your health journey with our intuitive dashboard. Track symptoms, medications, diet plans, and see your progress over time with detailed analytics.',
            image: 'Dashboard Image',
            reverse: false,
        },
    ];

    return (
        <section className="features section" id="features">
            <div className="container">
                <h2 className="section-title">Powerful Features</h2>
                <p className="section-subtitle">
                    Everything you need to embrace Ayurvedic wellness, all in one app.
                </p>

                <div className="features-list">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className={`feature-row ${feature.reverse ? 'reverse' : ''}`}
                        >
                            <div className="feature-content">
                                <span className="feature-subtitle">{feature.subtitle}</span>
                                <h3 className="feature-row-title">{feature.title}</h3>
                                <p className="feature-row-description">{feature.description}</p>
                                <a href="#download" className="btn btn-primary">
                                    Learn More
                                </a>
                            </div>
                            <div className="feature-image-wrapper">
                                <div className="image-placeholder feature-image">
                                    {/* Add feature image here */}
                                    <span>{feature.image}<br />( Add your image here )</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
