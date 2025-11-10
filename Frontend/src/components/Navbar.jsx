import React, { useState, useEffect } from 'react';
import '../styles/navbar.css';
import logo from '../assets/images/Logo.jpeg'; // Ajusta la ruta si es necesario
import translateNavbar from '../translate/translateNavbar';
import { useLanguage } from '../context/LanguageContext';
import Login from './Login'; // Formulario de inicio de sesión
import LoginBarberia from './LoginBarberia'; // 👈 Nuevo formulario de registro de barbería

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false); // 👈 Modal de Login
  const [showLoginBarberia, setShowLoginBarberia] = useState(false); // 👈 Modal de Barbería
  const { lang, setLang } = useLanguage();

  // Cerrar menú al redimensionar
  useEffect(() => {
    function onResize() {
      if (window.innerWidth > 768) setOpen(false);
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Evita desplazamiento de fondo al abrir modal
  useEffect(() => {
    document.body.style.overflow = (showLoginForm || showLoginBarberia) ? 'hidden' : 'auto';
  }, [showLoginForm, showLoginBarberia]);

  const t = translateNavbar[lang] || translateNavbar.es;
  const onChangeLang = (value) => setLang(value);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-logo-section">
          <img src={logo} alt="Logo BarberCloud" className="navbar-logo" />
          <span className="brand-text">{t.brand}</span>
        </div>

        <div className={`navbar-items-section ${open ? 'open' : ''}`}>
          <ul className="navbar-items">
            <li className="nav-item"><a href="#">{t.home}</a></li>

            {/* 👇 Al presionar Register se abre el formulario de barbería */}
            <li className="nav-item">
              <a href="#" onClick={(e) => { 
                e.preventDefault(); 
                setShowLoginBarberia(true);
              }}>
                {t.register}
              </a>
            </li>

            <li className="nav-item">
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  const contactSection = document.getElementById("contacto");
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: "smooth" });
                    // efecto de resalte temporal
                    contactSection.style.transition = "background 0.5s";
                    contactSection.style.background = "rgba(255, 255, 255, 0.95)"; // amarillo claro
                    setTimeout(() => {
                      contactSection.style.background = "white";
                    }, 1000);
                  }
                }}
              >
                {t.contact}
              </a>
            </li>

          </ul>

          {/* Selector de idioma móvil */}
          <div className="mobile-lang">
            <select
              className="lang-select mobile"
              aria-label={t.langLabel}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value)}
            >
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
          </div>

          {/* Botón Iniciar Sesión móvil */}
          <div className="mobile-login">
            <button
              className="mobile-login-btn"
              aria-label={t.login}
              onClick={() => setShowLoginForm(true)}
            >
              {t.login}
            </button>
          </div>
        </div>

        {/* Selector de idioma + Login + Menú (desktop) */}
        <div className="navbar-controls">
          <select
            className="lang-select desktop"
            aria-label={t.langLabel}
            value={lang}
            onChange={(e) => onChangeLang(e.target.value)}
          >
            <option value="es">{t.langOptionShort.es}</option>
            <option value="en">{t.langOptionShort.en}</option>
          </select>

          <button
            className="btn-login"
            onClick={() => setShowLoginForm(true)}
            aria-label={t.login}
          >
            {t.login}
          </button>

          <button
            className={`hamburger ${open ? 'is-active' : ''}`}
            aria-label={t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner" />
            </span>
          </button>
        </div>
      </nav>

      {/* 👇 Formularios flotantes */}
      {showLoginForm && <Login onClose={() => setShowLoginForm(false)} />}
      {showLoginBarberia && <LoginBarberia onClose={() => setShowLoginBarberia(false)} />}
    </>
  );
};

export default Navbar;
