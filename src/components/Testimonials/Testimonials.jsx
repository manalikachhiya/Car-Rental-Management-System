import { FiStar } from "react-icons/fi";
import "./Testimonials.css";

const TESTIMONIALS = [
  {
    name: "Ananya Sharma",
    role: "Frequent Traveler",
    avatar: "https://i.pravatar.cc/100?img=32",
    text: "DriveEase made my business trip so much easier. The booking process took less than five minutes and the car was spotless.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Weekend Explorer",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "Great range of cars and very transparent pricing. I rented an SUV for a family trip and it was a fantastic experience.",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Startup Founder",
    avatar: "https://i.pravatar.cc/100?img=47",
    text: "Customer support was excellent when I needed to extend my rental last minute. Highly recommend DriveEase!",
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="de-testimonials">
      <div className="container">
        <h2 className="section-title text-center">What Our Customers Say</h2>
        <p className="section-subtitle text-center">Real stories from real DriveEase customers</p>
        <div className="row g-4">
          {TESTIMONIALS.map((t) => (
            <div className="col-lg-4 col-md-6" key={t.name}>
              <div className="driveease-card p-4 h-100 fade-in-up">
                <div className="d-flex mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} size={14} fill={i < t.rating ? "#ffc107" : "none"} color="#ffc107" />
                  ))}
                </div>
                <p className="text-muted">&ldquo;{t.text}&rdquo;</p>
                <div className="d-flex align-items-center gap-3 mt-3">
                  <img src={t.avatar} alt={t.name} className="de-avatar" />
                  <div>
                    <h6 className="mb-0">{t.name}</h6>
                    <span className="text-muted small">{t.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
