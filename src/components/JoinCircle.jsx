import './JoinCircle.css';

const JoinCircle = () => {
    const steps = [
        {
            number: 1,
            title: 'Get your referral code',
            description: 'Contact us to receive your unique referral code.',
        },
        {
            number: 2,
            title: 'Register on Amrutam',
            description: 'Sign up on the Amrutam Doctors app or website to join our specialist network.',
        },
        {
            number: 3,
            title: 'Complete KYC',
            description: 'Fill in your details and upload the required documents for verification.',
        },
        {
            number: 4,
            title: 'Start consulting',
            description: 'Once verified, begin offering consultations and helping patients.',
        },
    ];

    return (
        <section className="join-circle section" id="onboarding">
            <div className="container">
                <h2 className="join-circle-title">Join Our Circle of Care</h2>
                <p className="join-circle-subtitle">Becoming a part of Amrutam is simple</p>

                <div className="join-circle-content">
                    <div className="steps-list">
                        {steps.map((step) => (
                            <div key={step.number} className="step-item">
                                <h3 className="step-item-title">
                                    <span className="step-label">Step {step.number}:</span> {step.title}
                                </h3>
                                <p className="step-item-description">{step.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="join-form-preview">
                        <div className="form-preview-card">
                            <div className="form-preview-header">
                                <span className="form-header-logo">AMRUTAM</span>
                                <span className="form-close">✕</span>
                            </div>
                            <div className="form-preview-content">
                                <h4>Become An Amrutam Doctor</h4>
                                <img 
                                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=300&fit=crop" 
                                    alt="Registration Form" 
                                    className="form-preview-image"
                                />
                                <div className="form-preview-fields">
                                    <div className="preview-field"></div>
                                    <div className="preview-field"></div>
                                    <div className="preview-field"></div>
                                    <button className="btn btn-primary preview-submit">Send Message</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default JoinCircle;
