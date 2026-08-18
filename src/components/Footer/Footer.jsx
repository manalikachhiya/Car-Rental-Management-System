import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiLinkedin, FiTwitter, FiMapPin, FiPhone, FiMail } from "react-icons/fi";
import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="de-footer">
      <div className="container py-5">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6">
            <h4 className="de-logo mb-3">
              Drive<span>Ease</span>
            </h4>
            <p className="text-white-50">
              Premium car rental service offering a wide range of vehicles for every journey —
              from economical hatchbacks to luxury supercars.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-uppercase fw-bold mb-3">Company</h6>
            <ul className="list-unstyled de-footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/cars">Our Fleet</Link></li>
              <li><Link to="/contact">Careers</Link></li>
              <li><Link to="/contact">Blog</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h6 className="text-uppercase fw-bold mb-3">Support</h6>
            <ul className="list-unstyled de-footer-links">
              <li><Link to="/contact">Help Center</Link></li>
              <li><Link to="/contact">FAQ</Link></li>
              <li><Link to="/contact">Privacy Policy</Link></li>
              <li><Link to="/contact">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="col-lg-4 col-md-6">
            <h6 className="text-uppercase fw-bold mb-3">Contact Us</h6>
            <ul className="list-unstyled de-footer-links">
              <li className="d-flex align-items-center gap-2">
                <FiMapPin /> 221B Baker Street, Mumbai, MH 400001
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiPhone /> +91 98765 43210
              </li>
              <li className="d-flex align-items-center gap-2">
                <FiMail /> support@driveease.com
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="de-footer-bottom text-center py-3">
        <p className="mb-0 text-white-50">&copy; {year} DriveEase. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
