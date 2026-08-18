import { FiTarget, FiEye } from "react-icons/fi";
import "./About.css";

const TEAM = [
  { name: "Arjun Mehta", role: "Founder & CEO", img: "https://i.pravatar.cc/200?img=11" },
  { name: "Sneha Kapoor", role: "Head of Operations", img: "https://i.pravatar.cc/200?img=45" },
  { name: "Vikram Singh", role: "Fleet Manager", img: "https://i.pravatar.cc/200?img=15" },
  { name: "Neha Joshi", role: "Customer Success Lead", img: "https://i.pravatar.cc/200?img=48" },
];

const About = () => {
  return (
    <>
      <section className="de-about-hero text-center text-white">
        <div className="container">
          <h1>About DriveEase</h1>
          <p>Driving happiness, one rental at a time.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <h2 className="section-title">Our Story</h2>
              <p className="text-muted">
                DriveEase began with a simple idea: renting a car should be as easy as ordering a
                coffee. What started as a small fleet of five vehicles has grown into a nationwide
                service trusted by thousands of travelers, business professionals, and families
                every year.
              </p>
              <p className="text-muted">
                Today we operate in over 30 cities with a diverse fleet spanning economy
                hatchbacks to luxury supercars, backed by a passionate team dedicated to making
                every journey effortless.
              </p>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
                alt="Our story"
                className="rounded-15 shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="driveease-card p-4 h-100">
                <FiTarget size={30} className="text-primary-custom mb-3" />
                <h4>Our Mission</h4>
                <p className="text-muted mb-0">
                  To provide accessible, reliable, and enjoyable car rental experiences for
                  everyone, backed by transparent pricing and outstanding service.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="driveease-card p-4 h-100">
                <FiEye size={30} className="text-primary-custom mb-3" />
                <h4>Our Vision</h4>
                <p className="text-muted mb-0">
                  To become the most loved car rental brand in the country by continuously
                  innovating and putting our customers first.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title text-center">Meet Our Team</h2>
          <p className="section-subtitle text-center">The people behind DriveEase</p>
          <div className="row g-4">
            {TEAM.map((member) => (
              <div className="col-lg-3 col-md-6" key={member.name}>
                <div className="driveease-card text-center p-4 h-100">
                  <img src={member.img} alt={member.name} className="de-team-avatar mb-3" />
                  <h6 className="mb-0">{member.name}</h6>
                  <span className="text-muted small">{member.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
