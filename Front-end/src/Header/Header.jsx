import React from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import LogoImage from "../assets/Logo/Logo.png"; // adjust path based on your folder structure

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src={LogoImage} alt="AquaSerenity Logo" className={styles.logoImg} />
        <span className={styles.logoText}>AquaSerenity</span>
      </div>

      <nav className={styles.nav}>
        <Link to="/services" className={styles.navItem}>Services</Link>
        <Link to="/profile" className={styles.navItem}>Profile</Link>
      </nav>

      <div className={styles.welcome}>Welcome, Guest</div>
    </header>
  );
}

export default Header;
