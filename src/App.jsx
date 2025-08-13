import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Blog from './pages/Blog';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Testimonials from './pages/Testimonials';
import TourPackages from './pages/TourPackages';
import Destinations from './pages/Destinations';
import Accommodation from './pages/Accommodation';
import './styles/globals.css';
import ScrollToTop from './components/ScrollToTop';
import GroupTours from './pages/GroupTours';
import Honeymoon from './pages/Honeymoon';
import LuxuryTours from './pages/LuxuryTours';
import PrivateTours from './pages/PrivateTours';




function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/packages" element={<TourPackages />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/accommodation" element={<Accommodation />} />
            <Route path="/grouptour" element={<GroupTours />} />
            <Route path="/honeymoon" element={<Honeymoon />} />
            <Route path="/Luxurytour" element={<LuxuryTours />} />
            <Route path="/Privatetour" element={<PrivateTours />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
