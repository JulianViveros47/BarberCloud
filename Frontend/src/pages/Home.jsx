import React from 'react';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';
import Contacto from '../components/Contacto';
import Inicio from '../components/Inicio';
import Nosotros from '../components/Nosotros';

export default function Home() {
  return (
    <>
      <Navbar />
      <Inicio />
      <Contacto />
      <Nosotros />
      <Footer />
    </>
  );
}
