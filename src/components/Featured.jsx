import './Featured.css';

const Featured = () => {
    const publications = [
        { name: 'THE TIMES OF INDIA', placeholder: 'THE TIMES OF INDIA' },
        { name: 'YOURSTORY', placeholder: 'YOURSTORY' },
        { name: 'Condé Nast Traveler', placeholder: 'Traveler' },
        { name: 'Living etc', placeholder: 'Livingetc' },
        { name: 'THE VOICE OF FASHION', placeholder: 'THE VOICE OF FASHION' },
        { name: 'GQ', placeholder: 'GQ' },
        { name: 'LIFESTYLE ASIA', placeholder: 'LIFESTYLE ASIA' },
        { name: 'VOGUE', placeholder: 'VOGUE' },
        { name: 'Forbes 30', placeholder: 'Forbes 30' },
    ];

    return (
        <section className="featured">
            <div className="container">
                <h2 className="featured-title">Featured</h2>
                <p className="featured-subtitle">
                    Recognized and celebrated by leading publications – Amrutam in the spotlight!
                </p>
                <div className="featured-logos">
                    {publications.map((pub, index) => (
                        <div key={index} className="publication-logo">
                            {/* Add publication logo here */}
                            <span>{pub.placeholder}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Featured;
