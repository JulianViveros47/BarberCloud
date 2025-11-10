import React, { useRef } from 'react';
import '../styles/login.css';
import { useLanguage } from '../context/LanguageContext';
import translateLogin from '../translate/translateLogin';
import googleLogo from '../assets/images/Logo-Google.png'; // 👈 agrega el logo de Google en tu carpeta

const Login = ({ onClose }) => {
  const { lang } = useLanguage();
  const t = translateLogin[lang] || translateLogin.es;
  const overlayRef = useRef(null);

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) {
      onClose();
    }
  };

  return (
    <div className="login-overlay" ref={overlayRef} onClick={handleOverlayClick}>
      <div className="login-container">
        <div className="login-header">
        <button className="login-close" onClick={onClose}>✂️</button>
        <h2 className="login-title">{t.title}</h2>
        </div>
        <form className="login-form">
          <label className="login-label">
            {t.email}
            <input type="email" className="login-input" placeholder={t.emailPlaceholder} />
          </label>
          <label className="login-label">
            {t.password}
            <input type="password" className="login-input" placeholder={t.passwordPlaceholder} />
          </label>
          <button type="submit" className="login-button">{t.loginBtn}</button>

          {/* 👇 Separador visual */}
          <div className="login-divider">
            <span>💈</span>
          </div>

          {/* 👇 Botón de Google (solo diseño) */}
          <button type="button" className="login-google-btn">
            <img src={googleLogo} alt="Google" className="google-icon" />
            {t.googleLogin}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
