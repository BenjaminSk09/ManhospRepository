import React from "react";
import "../styles/nav.css";
// Salimos de 'components', entramos a 'assets' y tomamos el archivo
import logo from "../assets/Logo.jpg"; 

const Nav = () => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="Logo Manhosp" className="nav-logo" />
      </div>
      
      <ul className="nav-menu">
        <li><a href="#catalog">Catálogo</a></li>
        <li><a href="#about">Nosotros</a></li>
        <li><a href="#contact">Contacto</a></li>
      </ul>
    </nav>
  );
};

export default Nav;