import { Link } from "react-router-dom";
import "./Hero.css";

// Large hero banner shown at the top of the homepage.
const Hero = () => {
  return (
    <section className="de-hero d-flex align-items-center">
      <div className="container">
        <div className="de-hero-content fade-in-up">
          <span className="de-hero-badge">#1 Car Rental Platform</span>
          <h1 className="de-hero-title">
            Drive Your <span>Dream Car</span> Today
          </h1>
          <p className="de-hero-subtitle">
            From economical hatchbacks to premium supercars — book the perfect ride for any
            occasion in just a few clicks.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <Link to="/booking">
              <button className="btn-accent-custom">Book Now</button>
            </Link>
            <Link to="/cars">
              <button className="btn-outline-custom">Explore Cars</button>
            </Link>
          </div>

          <div className="de-hero-stats d-flex flex-wrap gap-4 mt-5">
            <div>
              <h3>20+</h3>
              <p>Premium Cars</p>
            </div>
            <div>
              <h3>15K+</h3>
              <p>Happy Customers</p>
            </div>
            <div>
              <h3>30+</h3>
              <p>Cities Covered</p>
            </div>
            <div>
              <h3>4.9★</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
