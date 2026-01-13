import { useState } from 'react';
import './AppShowcase.css';

const AppShowcase = () => {
    const [activeTab, setActiveTab] = useState('consultations');

    const tabs = [
        { id: 'consultations', label: 'Consultations' },
        { id: 'payment', label: 'Payment withdrawal' },
        { id: 'schedule', label: 'Schedule' },
    ];

    const screens = {
        consultations: [
            { title: 'Value Your Practice', placeholder: 'Consultation Fee Screen' },
            { title: "Today's Healing Journey", placeholder: 'Appointments Screen' },
            { title: 'Consultation Details', placeholder: 'Appointment Details Screen' },
        ],
        payment: [
            { title: 'Smart Wallet', placeholder: 'Wallet Overview' },
            { title: 'Withdrawals', placeholder: 'Withdrawal History' },
            { title: 'Earnings', placeholder: 'Earnings Details' },
        ],
        schedule: [
            { title: 'Your Schedule', placeholder: 'Schedule Overview' },
            { title: 'Availability', placeholder: 'Availability Settings' },
            { title: 'Appointments', placeholder: 'Appointment Calendar' },
        ],
    };

    return (
        <section className="app-showcase section">
            <div className="container">
                <div className="showcase-tabs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            className={`showcase-tab ${activeTab === tab.id ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <div className="showcase-screens">
                    {screens[activeTab].map((screen, index) => (
                        <div key={index} className="phone-screen-wrapper">
                            <p className="screen-title">{screen.title}</p>
                            <div className="phone-device">
                                <div className="phone-notch"></div>
                                <img 
                                    src={`/images/app-screen-${index + 1}.png`}
                                    alt={screen.title}
                                    className="phone-content"
                                    onError={(e) => {
                                        e.target.src = `https://images.unsplash.com/photo-${
                                            index === 0 ? '1576091160399-112ba8d25d1d' :
                                            index === 1 ? '1559757175-5700dde675bc' :
                                            '1612349317150-e413f6a5b16d'
                                        }?w=300&h=600&fit=crop`;
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="showcase-cta">
                    <a href="#join" className="btn btn-primary">Join Now</a>
                </div>
            </div>
        </section>
    );
};

export default AppShowcase;
