import './HowItWorks.css';

const HowItWorks = () => {
    const steps = [
        {
            number: '01',
            title: 'Download the App',
            description: 'Get started by downloading our app from the App Store or Google Play. Quick and easy setup.',
        },
        {
            number: '02',
            title: 'Create Your Profile',
            description: 'Complete your Ayurvedic assessment and health profile to receive personalized recommendations.',
        },
        {
            number: '03',
            title: 'Book Consultation',
            description: 'Browse our verified practitioners and book a consultation at a time that works for you.',
        },
        {
            number: '04',
            title: 'Start Your Journey',
            description: 'Follow your personalized plan, track progress, and achieve your wellness goals.',
        },
    ];

    return (
        <section className="how-it-works section" id="how-it-works">
            <div className="container">
                <h2 className="section-title">How It Works</h2>
                <p className="section-subtitle">
                    Start your Ayurvedic wellness journey in just 4 simple steps.
                </p>

                <div className="how-it-works-content">
                    <div className="steps-container">
                        {steps.map((step, index) => (
                            <div key={index} className="step-card">
                                <div className="step-number">{step.number}</div>
                                <div className="step-content">
                                    <h3 className="step-title">{step.title}</h3>
                                    <p className="step-description">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="phone-mockups">
                        <div className="phone-mockup phone-mockup-1">
                            <div className="image-placeholder phone-screen">
                                {/* Add phone screenshot here */}
                                <span>App Screen 1<br />( Add image here )</span>
                            </div>
                        </div>
                        <div className="phone-mockup phone-mockup-2">
                            <div className="image-placeholder phone-screen">
                                {/* Add phone screenshot here */}
                                <span>App Screen 2<br />( Add image here )</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
