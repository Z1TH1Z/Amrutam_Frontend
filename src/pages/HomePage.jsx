import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Featured from '../components/Featured';
import WhyDoctors from '../components/WhyDoctors';
import JoinCircle from '../components/JoinCircle';
import AppShowcase from '../components/AppShowcase';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import DownloadApp from '../components/DownloadApp';
import LetsConnect from '../components/LetsConnect';
import Footer from '../components/Footer';

const HomePage = () => {
    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Featured />
                <WhyDoctors />
                <JoinCircle />
                <AppShowcase />
                <Testimonials />
                <FAQ />
                <DownloadApp />
                <LetsConnect />
            </main>
            <Footer />
        </>
    );
};

export default HomePage;
