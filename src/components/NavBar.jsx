
import { useState } from "react";
import translations from "../Services/translations/translationsNavbar.js";
import "../Styles/Navbar.css";
import marcas from "../Services/Marcas";

function Navbar({ language, setLanguage }) {
    const [languageMenuOpen, setLanguageMenuOpen] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const text = translations[language].navbar;

    function changeLanguage(newLanguage) {
        setLanguage(newLanguage);
        setLanguageMenuOpen(false);
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <header className="navbar-container">
            <nav className="navbar">

                <a
                    href="#inicio"
                    className="navbar__logo"
                    onClick={closeMenu}
                >
                    VEXEL
                </a>

                <div className={`navbar__links ${menuOpen ? "open" : ""}`}>
                    <a href="#servicios" onClick={closeMenu}>
                        {text.servicios}
                    </a>

                    <a href="#portafolio" onClick={closeMenu}>
                        {text.portafolio}
                    </a>

                    {marcas.length > 0 && (
                        <a href="#clientes" onClick={closeMenu}>
                            {text.clientes}
                        </a>
                    )}

                    <a href="#proceso" onClick={closeMenu}>
                        {text.proceso}
                    </a>

                    <a href="#contacto" onClick={closeMenu}>
                        {text.contacto}
                    </a>
                </div>

                <div className="navbar__language">
                    <button
                        className="navbar__language-button"
                        onClick={() => setLanguageMenuOpen(!languageMenuOpen)}
                        aria-label={text.idioma}
                        aria-expanded={languageMenuOpen}
                    >
                        {language.toUpperCase()}

                        <span className="navbar__language-arrow">
                            {languageMenuOpen ? "▲" : "▼"}
                        </span>
                    </button>

                    {languageMenuOpen && (
                        <div className="navbar__language-menu">
                            <button
                                className={language === "es" ? "active" : ""}
                                onClick={() => changeLanguage("es")}
                            >
                                {text.espanol}
                            </button>

                            <button
                                className={language === "en" ? "active" : ""}
                                onClick={() => changeLanguage("en")}
                            >
                                {text.ingles}
                            </button>
                        </div>
                    )}
                </div>

                <button
                    className="navbar__menu-button"
                    aria-label={text.menu}
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? "✕" : "☰"}
                </button>

            </nav>
        </header>
    );
}

export default Navbar;
