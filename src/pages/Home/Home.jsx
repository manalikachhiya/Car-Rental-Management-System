import { Link } from "react-router-dom";
import Hero from "../../components/Hero/Hero";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import Newsletter from "../../components/Newsletter/Newsletter";
import CarCard from "../../components/CarCard/CarCard";
import { useCars } from "../../context/CarsContext";
import { FiCheckCircle, FiTruck, FiTool, FiCalendar } from "react-icons/fi";
import "./Home.css";

const SERVICES = [
  { icon: <FiTruck />, title: "Airport Pickup & Drop", desc: "Convenient pickup and drop-off at all major airports." },
  { icon: <FiTool />, title: "24/7 Roadside Assistance", desc: "Help is always a phone call away, wherever you are." },
  { icon: <FiCalendar />, title: "Flexible Booking", desc: "Modify or cancel your booking with ease, no hassle." },
];

const Home = () => {
  const { cars } = useCars();
  const featured = cars.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Company Introduction */}
      <section className="de-intro">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80"
                alt="DriveEase showroom"
                className="rounded-15 shadow-sm"
              />
            </div>
            <div className="col-lg-6">
              <h2 className="section-title">About DriveEase</h2>
              <p className="text-muted">
                Since our founding, DriveEase has grown into one of the most trusted names in car
                rentals — offering a curated fleet of over 20 vehicles ranging from budget-friendly
                hatchbacks to head-turning supercars.
              </p>
              <ul className="de-intro-list list-unstyled">
                <li><FiCheckCircle /> Verified and insured vehicles</li>
                <li><FiCheckCircle /> Transparent, no hidden-fee pricing</li>
                <li><FiCheckCircle /> Easy online booking in minutes</li>
                <li><FiCheckCircle /> Pan-India pickup and drop locations</li>
              </ul>
              <Link to="/about">
                <button className="btn-primary-custom mt-2">Learn More</button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="de-featured bg-card">
        <div className="container">
          <h2 className="section-title text-center">Featured Cars</h2>
          <p className="section-subtitle text-center">Hand-picked vehicles our customers love most</p>
          <div className="row g-4">
            {featured.map((car) => (
              <div className="col-lg-4 col-md-6" key={car.id}>
                <CarCard car={car} />
              </div>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/cars">
              <button className="btn-outline-dark-custom px-4 py-2">View All Cars</button>
            </Link>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Services */}
      <section className="de-services">
        <div className="container">
          <h2 className="section-title text-center">Our Services</h2>
          <p className="section-subtitle text-center">Everything you need for a smooth rental experience</p>
          <div className="row g-4">
            {SERVICES.map((s) => (
              <div className="col-lg-4" key={s.title}>
                <div className="driveease-card p-4 d-flex gap-3 align-items-start h-100">
                  <div className="de-service-icon">{s.icon}</div>
                  <div>
                    <h5>{s.title}</h5>
                    <p className="text-muted small mb-0">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="de-stats-banner">
        <div className="container">
          <div className="row text-center g-4">
            <div className="col-6 col-md-3">
              <h2>20+</h2>
              <p>Premium Vehicles</p>
            </div>
            <div className="col-6 col-md-3">
              <h2>15,000+</h2>
              <p>Happy Customers</p>
            </div>
            <div className="col-6 col-md-3">
              <h2>30+</h2>
              <p>Cities Covered</p>
            </div>
            <div className="col-6 col-md-3">
              <h2>4.9/5</h2>
              <p>Customer Rating</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />
      <Newsletter />
    </>
  );
};

export default Home;
