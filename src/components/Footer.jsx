import React from "react";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

function Footer() {
  return (
    <>
      {/* Call-to-action Section */}
      <div className="bg-primary p-4 text-center">
        <h2 className="text-white">Hire Us &amp; Let's Get Started</h2>
      </div>

      {/* Main Footer */}
      <div className="container-fluid p-5 bg-dark text-white">
        <div className="container p-5">
          <div className="row">
            
            {/* About Us */}
            <div className="col-md-4">
              <h3>About Us</h3>
              <p className="p-text">
                We are an IT solutions provider specializing in web development,
                cloud computing, cybersecurity, and digital transformation
                services for businesses of all sizes.
              </p>
            </div>

            {/* Features */}
            <div className="col-md-2">
              <h3>Quick Links</h3>
              <ul className="p-0 m-0">
                <li className="list-unstyled">
                  <a href="/about" className="p-text fs-6 text-decoration-none text-white">About</a>
                </li>
                <li className="list-unstyled">
                  <a href="/services" className="p-text fs-6 text-decoration-none text-white">Services</a>
                </li>
                <li className="list-unstyled">
                  <a href="/contact" className="p-text fs-6 text-decoration-none text-white">Contact</a>
                </li>
                <li className="list-unstyled">
                  <a href="/careers" className="p-text fs-6 text-decoration-none text-white">Careers</a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="col-md-3">
              <h3>Follow Us</h3>
              <div className="d-flex gap-3">
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <Facebook size={20} color="#ffffff" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <Linkedin size={20} color="#ffffff" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <Instagram size={20} color="#ffffff" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <Twitter size={20} color="#ffffff" />
                </a>
              </div>
            </div>

            {/* Newsletter */}
            <div className="col-md-3">
              <h3>Subscribe</h3>
              <p className="p-text">Stay updated with the latest IT trends.</p>
              <div className="position-relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="rounded-5 p-2 ps-3 pe-5 bg-dark border border-white text-white w-100"
                />
                <button
                  className="position-absolute end-0 top-0 mt-1 me-1 btn btn-sm btn-primary rounded-5 px-3"
                  style={{ height: '80%' }}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
