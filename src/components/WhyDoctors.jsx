import './WhyDoctors.css';

const WhyDoctors = () => {
    const features = [
        {
            id: 1,
            title: 'Instant FREE 5-Mins Call',
            description: 'We understand the importance of building trust with your patients. That\'s why Amrutam offers a free 5-minute call, helping you connect instantly and foster lasting patient relationships with ease.',
            highlight: 'free 5-minute call',
            imagePlaceholder: 'Doctor Call Image',
        },
        {
            id: 2,
            title: 'Forum for Meaningful Connections',
            description: 'We value your journey in Ayurveda. The Amrutam Forum helps you engage with patients, answer questions, while the "Thoughts" section allows you to share deeper Ayurvedic wisdom.',
            imagePlaceholder: 'Forum Image',
        },
        {
            id: 3,
            title: 'Choose Your Session Mode',
            description: 'Amrutam offers you to connect with patients via Instant Chat, Instant Call, or Schedule Video call. Each option offers flexibility and personalized care to suit individual needs.',
            imagePlaceholder: 'Session Mode Image',
        },
        {
            id: 4,
            title: 'Smart Wallet',
            description: 'We understand the need for seamless transactions. With Amrutam Wallet, you can easily withdraw payments, and for your security, a one-time password is sent to your registered mobile number during withdrawals.',
            imagePlaceholder: 'Smart Wallet Image',
        },
        {
            id: 5,
            title: 'Flexible Work Timing',
            description: 'We recognize the importance of managing your time. With the availability toggle in the doctor\'s app, you control when patients can book consultations, ensuring a balanced and stress-free practice.',
            imagePlaceholder: 'Flexible Timing Image',
        },
    ];

    return (
        <section className="why-doctors section" id="about">
            <div className="container">
                <h2 className="why-doctors-title">Why Doctors Choose Us?</h2>
                <p className="why-doctors-subtitle">
                    Unlock the Benefits of Smarter Healthcare Management and Patient Care
                </p>

                <div className="features-list">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`feature-block ${index % 2 === 1 ? 'reverse' : ''}`}
                        >
                            <div className="feature-visual">
                                <div className="feature-bg-circle"></div>
                                <img 
                                    src={`https://images.unsplash.com/photo-${
                                        index === 0 ? '1576091160550-081d191a0c5e' : 
                                        index === 1 ? '1573497019940-1c28c88b4f3e' :
                                        index === 2 ? '1576091160399-112ba8d25d1d' :
                                        index === 3 ? '1559757175-5700dde675bc' :
                                        '1612349317150-e413f6a5b16d'
                                    }?w=500&h=400&fit=crop`}
                                    alt={feature.title}
                                    className="feature-image-block"
                                />
                            </div>
                            <div className="feature-text">
                                <h3 className="feature-block-title">{feature.title}</h3>
                                <p className="feature-block-description">{feature.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyDoctors;
