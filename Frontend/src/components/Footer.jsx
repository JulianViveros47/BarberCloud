import React from 'react';
import '../styles/footer.css';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';
import translateFooter from '../translate/translateFooter';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { lang } = useLanguage();
  const t = translateFooter[lang] || translateFooter.es;
  const copyright = t.copyright.replace('{year}', new Date().getFullYear());



  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-copyright">
          <p className="brand">{copyright}</p>
        </div>
        <div className="footer-social" aria-label="Redes sociales de BarberCloud">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FaFacebookF className="social-icon facebook" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FaInstagram className="social-icon instagram" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FaTwitter className="social-icon twitter" />
          </a>
          <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <FaWhatsapp className="social-icon whatsapp" />
          </a>
        </div>
      </div>
    </footer>
  );
}
