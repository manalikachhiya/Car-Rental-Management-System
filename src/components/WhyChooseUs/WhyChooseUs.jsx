import { FiShield, FiClock, FiDollarSign, FiHeadphones } from "react-icons/fi";
import "./WhyChooseUs.css";

const REASONS = [
  { icon: <FiShield />, title: "Fully Insured Fleet", desc: "Every vehicle is comprehensively insured for total peace of mind." },
  { icon: <FiClock />, title: "24/7 Availability", desc: "Book, pick up, or extend your rental any time, day or night." },
  { icon: <FiDollarSign />, title: "Best Price Guarantee", desc: "Transparent pricing with no hidden fees — ever." },
  { icon: <FiHeadphones />, title: "Dedicated Support", desc: "Our support team is always ready to help with any query." },
];

const WhyChooseUs = () => {
  return (
    <section className="de-why">
      <div className="container">
        <h2 className="section-title text-center">Why Choose DriveEase</h2>
        <p className="section-subtitle text-center">
          We make renting a car simple, fast and worry-free
        </p>
        <div className="row g-4">
          {REASONS.map((r, i) => (
            <div className="col-lg-3 col-md-6" key={r.title}>
              <div className="driveease-card p-4 text-center h-100 fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="de-why-icon">{r.icon}</div>
                <h5 className="mt-3">{r.title}</h5>
                <p className="text-muted small mb-0">{r.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
