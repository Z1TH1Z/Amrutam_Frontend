import { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: 'What is Amrutam?',
            answer: 'Amrutam is a platform that connects Ayurvedic practitioners with patients seeking holistic healthcare solutions. We provide tools for consultations, patient management, and practice growth.',
        },
        {
            question: 'How does Amrutam help me grow as a practitioner?',
            answer: 'Amrutam helps you reach more patients through our platform, offers flexible scheduling, provides a smart wallet for easy payments, and gives you access to our forum for meaningful connections with the Ayurvedic community.',
        },
        {
            question: 'How do I become a part of Amrutam Doctor?',
            answer: 'Simply get your referral code, register on the Amrutam Doctors app or website, complete your KYC verification, and start consulting with patients.',
        },
        {
            question: 'What is Amrutam Global as a platform?',
            answer: 'Amrutam Global is our international platform that connects Ayurvedic practitioners with patients worldwide, enabling you to offer consultations across borders.',
        },
        {
            question: 'What documents do I need to provide?',
            answer: 'You need to provide your BAMS degree certificate, registration certificate from the state medical board, identity proof, and address proof for KYC verification.',
        },
        {
            question: 'Is there a fee to join Amrutam?',
            answer: 'No, joining Amrutam is completely free. We only take a small commission on successful consultations to maintain and improve the platform.',
        },
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="faq section" id="faq">
            <div className="container">
                <h2 className="faq-title">Frequently Asked Questions</h2>
                <p className="faq-subtitle">
                    Find quick answers to common questions to help you navigate the app and its features easily.
                </p>

                <div className="faq-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`faq-item ${openIndex === index ? 'open' : ''}`}
                        >
                            <button
                                className="faq-question"
                                onClick={() => toggleFAQ(index)}
                                aria-expanded={openIndex === index}
                            >
                                <span>{faq.question}</span>
                                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
                            </button>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="faq-cta">
                    <a href="#contact" className="btn btn-primary">See More</a>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
