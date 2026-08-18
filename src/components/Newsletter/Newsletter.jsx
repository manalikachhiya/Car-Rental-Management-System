import { useState } from "react";
import { FiSend } from "react-icons/fi";
import { useToast } from "../../context/ToastContext";
import { isValidEmail } from "../../utils/validators";
import "./Newsletter.css";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address", "error");
      return;
    }
    showToast("Thanks for subscribing to DriveEase updates!", "success");
    setEmail("");
  };

  return (
    <section className="de-newsletter">
      <div className="container">
        <div className="de-newsletter-box driveease-card p-5 text-center">
          <h2 className="section-title">Get Exclusive Deals</h2>
          <p className="section-subtitle mb-4">
            Subscribe to our newsletter and be the first to know about special offers and new arrivals.
          </p>
          <form className="de-newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="btn-primary-custom d-flex align-items-center gap-2">
              Subscribe <FiSend size={16} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
