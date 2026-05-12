import React from 'react';
import { ShoppingBag, Globe, Send, Camera, Play, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <ShoppingBag size={24} strokeWidth={2.5} />
              </div>
              <span>Shopcart</span>
            </div>
            <p className="brand-desc">
              Experience the future of audio. We bring you the most premium headphones and earbuds from the world's leading brands, delivered with care.
            </p>
            <div className="social-links">
              <button className="social-icon"><Globe size={18} /></button>
              <button className="social-icon"><Send size={18} /></button>
              <button className="social-icon"><Camera size={18} /></button>
              <button className="social-icon"><Play size={18} /></button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Categories</a></li>
              <li><a href="#">Flash Deals</a></li>
              <li><a href="#">What's New</a></li>
              <li><a href="#">Gift Cards</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-links">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#">Track Order</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Returns & Refunds</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">FAQs</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-newsletter">
            <h4>Join Our Newsletter</h4>
            <p>Get 10% off your first order plus latest audio news and exclusive deals.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={16} />
                <span>+001 234 567 890</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>123 Audio Lane, Sound City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 Shopcart. All rights reserved.</p>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
