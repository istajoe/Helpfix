import React from 'react';
import Navbar from '../components/navbar';
import Header from '../components/header';
import Footer from '../components/footer';
import ServiceCard from '../components/serviceCard';
import SearchHero from '../components/searchHero';
import TrendingCard from '../components/trendingCard';
import StatsCard from '../components/statsCard';
import PopularProjects from '../components/popularProject';
import Reviews from '../components/review';
import Guarantee from '../components/guarantee';
import HowItWorks from '../components/howitwork';
import '../styles/home.css'

// Example icons (place actual SVGs or PNGs in src/assets/icons/)
import plumbingIcon from '../assets/icons/plumbing.png';
import electricalIcon from '../assets/icons/electrical.png';
import carpentryIcon from '../assets/icons/carpenter.svg';
import paintingIcon from '../assets/icons/painting.png';
import cleaningIcon from '../assets/icons/cleaning.png';
import movingIcon from '../assets/icons/moving.png';
import outdoorIcon from '../assets/icons/outdoors.png';
import electronicsIcon from '../assets/icons/electronics.png';


const services = [
  { title: 'Plumbing', description: 'Fix leaks, taps, and pipelines.', icon: plumbingIcon },
  { title: 'Electrical', description: 'Wiring, sockets, and repairs.', icon: electricalIcon },
  { title: 'Carpenter', description: 'Furniture, cabinets, and woodwork.', icon: carpentryIcon },
  { title: 'Painting', description: 'Interior and exterior painting services.', icon: paintingIcon },
  { title: 'Cleaning', description: 'Home and office cleaning services.', icon: cleaningIcon },
  { title: 'moving', description: 'Home and office item moving services.', icon: movingIcon },
  { title: 'outdoor', description: 'outdoors maintainance services.', icon: outdoorIcon },
  { title: 'electronics', description: 'electronics and gadget repair services.', icon: electronicsIcon },
];

const Home: React.FC = () => {
  return (
    <>
      <Navbar />

      <Header />
      <SearchHero />
      <div className="container" id="services">
        <section className="services-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </section>
      </div>
      <TrendingCard />
      <StatsCard />
      <PopularProjects />
      <Reviews />
      <Guarantee />
      <HowItWorks />
      <Footer />
    </>
  );
};

export default Home;
