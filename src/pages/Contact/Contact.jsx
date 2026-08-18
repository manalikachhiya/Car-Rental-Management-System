import { useState } from "react";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import { validateContactForm } from "../../utils/validators";
import { useToast } from "../../context/ToastContext";
import "./Contact.css";

const initialForm = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const { showToast } = useToast();

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      showToast("Please fix the errors in the form", "error");
      return;
    }
    showToast("Your message has been sent! We'll get back to you soon.", "success");
    setForm(initialForm);
  };

  return (
    <section className="de-contact-page">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle mb-0">We'd love to hear from you</p>
        </div>

        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div className="driveease-card p-4 text-center h-100">
              <FiMapPin size={26} className="text-primary-custom mb-2" />
              <h6>Our Address</h6>
              <p className="text-muted small mb-0">221B Baker Street, Mumbai, MH 400001</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="driveease-card p-4 text-center h-100">
              <FiPhone size={26} className="text-primary-custom mb-2" />
              <h6>Call Us</h6>
              <p className="text-muted small mb-0">+91 98765 43210</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="driveease-card p-4 text-center h-100">
              <FiMail size={26} className="text-primary-custom mb-2" />
              <h6>Email Us</h6>
              <p className="text-muted small mb-0">support@driveease.com</p>
            </div>
          </div>
        </div>

        <div className="row g-5">
          <div className="col-lg-6">
            <div className="driveease-card p-4 p-md-5">
              <h4 className="mb-4">Send us a message</h4>
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label>Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" />
                  {errors.name && <span className="de-error">{errors.name}</span>}
                </div>
                <div className="mb-3">
                  <label>Email *</label>
                  <input name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" />
                  {errors.email && <span className="de-error">{errors.email}</span>}
                </div>
                <div className="mb-3">
                  <label>Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Subject" />
                </div>
                <div className="mb-3">
                  <label>Message *</label>
                  <textarea name="message" rows="4" value={form.message} onChange={handleChange} placeholder="Your message" />
                  {errors.message && <span className="de-error">{errors.message}</span>}
                </div>
                <button type="submit" className="btn-primary-custom w-100 py-2">Send Message</button>
              </form>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="de-map-placeholder driveease-card d-flex align-items-center justify-content-center h-100">
              <div className="text-center text-muted">
                <FiMapPin size={40} className="mb-2" />
                <p className="mb-0">Google Map Placeholder</p>
                <small>221B Baker Street, Mumbai</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
