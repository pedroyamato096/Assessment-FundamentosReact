import { useState } from "react";
import style from "../styles/Header.module.css";
import { FaAccusoft } from "react-icons/fa";
import { FaBars } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={style.header}>
      <div className={style.logo}>
        <FaAccusoft size={27} />
      </div>

      <button
        className={style.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <FaBars size={27} color="white" />
      </button>

      <nav className={`${style.nav} ${menuOpen ? style.open : ""}`}>
        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Sobre</a>
          </li>
          <li>
            <a href="#">Serviços</a>
          </li>
          <li>
            <a href="#">Contato</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
