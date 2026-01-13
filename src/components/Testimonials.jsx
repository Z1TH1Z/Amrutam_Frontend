import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            id: 1,
            name: 'Dr. Pooja Deshmukh',
            credential: 'BAMS',
            avatar: 'PD',
            text: '"Amrutam\'s formulations stay true to the ancient wisdom of Ayurveda. Their authentic, chemical-free products help restore balance and promote holistic well-being. I often recommend them to my patients seeking natural healing."',
        },
        {
            id: 2,
            name: 'Dr. Rajesh Iyer',
            credential: 'Ayurvedic Practitioner',
            avatar: 'RI',
            rating: 5,
            text: '"Amrutam beautifully bridges the gap between traditional Ayurveda and modern wellness. Their high-quality ingredients and ethical practices make them a trustworthy choice for those looking to embrace a healthier lifestyle."',
            featured: true,
        },
        {
            id: 3,
            name: 'Dr. Ananya Sharma',
            credential: 'BAMS',
            avatar: 'AS',
            rating: 5,
            text: '"As an Ayurvedic doctor, I appreciate Amrutam\'s commitment to purity and efficacy. Their herbal blends are thoughtfully crafted, ensuring maximum benefits for mind and body. I\'ve personally seen positive results in my patients using their products."',
        },
    ];

    return (
        <section className="testimonials section" id="testimonials">
            <div className="container">
                <h2 className="testimonials-title">What other Ayurvedic Doctors are Saying</h2>
                <p className="testimonials-subtitle">
                    Trusted by experts – Hear what Ayurvedic doctors say about Amrutam!
                </p>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className={`testimonial-card ${testimonial.featured ? 'featured' : ''}`}
                        >
                            <div className="testimonial-header">
                                <div className="testimonial-avatar">
                                    <img 
                                        src={`https://i.pravatar.cc/150?img=${testimonial.id + 10}`}
                                        alt={testimonial.name}
                                    />
                                </div>
                                <div className="testimonial-info">
                                    <h4 className="testimonial-name">
                                        {testimonial.name}
                                        {testimonial.credential && (
                                            <span className="testimonial-credential">, {testimonial.credential}</span>
                                        )}
                                    </h4>
                                    {testimonial.rating && (
                                        <div className="testimonial-rating">
                                            {[...Array(testimonial.rating)].map((_, i) => (
                                                <span key={i} className="star">★</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                            <p className="testimonial-text">{testimonial.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
