import React, { useEffect, useState } from "react";
import "../styles/loginbarberia.css";
import { useLanguage } from "../context/LanguageContext";
import translateLoginBarberia from "../translate/translateLoginBarberia";

const LoginBarberia = ({ onClose }) => {
  const { lang } = useLanguage();
  const t = translateLoginBarberia[lang] || translateLoginBarberia.es;

  // Estados para colores
  const [primaryColor, setPrimaryColor] = useState("#fdfbfbff");
  const [secondaryColor, setSecondaryColor] = useState("#f2f2f7ff");

  // Cerrar con tecla ESC
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  const handleOutsideClick = (e) => {
    if (e.target.classList.contains("loginbarberia-overlay")) {
      onClose();
    }
  };

  return (
    <div className="loginbarberia-overlay" onClick={handleOutsideClick}>
      <div className="loginbarberia-container">
        <button className="close-btn" onClick={onClose}>✂️</button>
        <h2 className="loginbarberia-title">{t.title}</h2>

        <form className="loginbarberia-form">
          {/* Fila 1: Nombres */}
          <div className="form-row">
            <input type="text" placeholder={t.firstName} required />
            <input type="text" placeholder={t.secondName} required />
            <input type="text" placeholder={t.thirdName} required />
          </div>

          {/* Fila 2: Ubicación */}
          <div className="form-row">
            <input type="text" placeholder={t.department} required />
            <input type="text" placeholder={t.city} required />
            <input type="text" placeholder={t.town} required />
          </div>

          {/* Fila 3: Logo y colores */}
          <div className="form-row">
            <div className="file-input">
              <label>{t.logo}</label>
              <input type="file" accept="image/*" required />
            </div>
            <div className="color-input">
              <label>{t.primaryColor}</label>
              <input
                type="color"
                value={primaryColor}
                onChange={(e) => setPrimaryColor(e.target.value)}
                style={{ backgroundColor: primaryColor }}
                required
              />
            </div>
            <div className="color-input">
              <label>{t.secondaryColor}</label>
              <input
                type="color"
                value={secondaryColor}
                onChange={(e) => setSecondaryColor(e.target.value)}
                style={{ backgroundColor: secondaryColor }}
                required
              />
            </div>
          </div>

          {/* Fila 4: Contacto */}
          <div className="form-row">
            <input type="tel" placeholder={t.phone} required />
            <input type="email" placeholder={t.email} required />
            <input type="password" placeholder={t.password} required />
          </div>

          {/* Botón centrado */}
          <div className="form-row-button">
            <button type="submit" className="loginbarberia-btn">
              {t.register}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginBarberia;
