import React, { useState } from "react";
import "../styles/contacto.css";
import { useLanguage } from "../context/LanguageContext";
import translateContacto from "../translate/translateContacto";

const Contacto = () => {
  const { lang } = useLanguage();
  const t = translateContacto[lang] || translateContacto.es;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí iría la lógica de envío (backend)
    console.log(formData);
    alert(t.successMessage);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div id="contacto" className="contacto-container">
    <h2 className="contacto-title">{t.title}</h2>
    <form className="contacto-form" onSubmit={handleSubmit}>
        <input
        type="text"
        name="name"
        placeholder={t.name}
        value={formData.name}
        onChange={handleChange}
        required
        />
        <input
        type="email"
        name="email"
        placeholder={t.email}
        value={formData.email}
        onChange={handleChange}
        required
        />
        <textarea
        name="message"
        placeholder={t.message}
        value={formData.message}
        onChange={handleChange}
        required
        />
        <button type="submit" className="contacto-btn">{t.send}</button>
    </form>
    </div>

  );
};

export default Contacto;
