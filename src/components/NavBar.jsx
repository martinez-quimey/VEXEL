import { useState } from "react";
import translations from "../Services/translations";
import "../Styles/Navbar.css";
import marcas from "../Services/Marcas";

function Navbar({ language, setLanguage }) {
    const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

    const text = translations[language].navbar;

    function changeLanguage(newLanguage) {
        setLanguage(newLanguage);
        setLanguageMenuOpen(false);
    }

    return (
        <header className="navbar-container">
            <nav className="navbar">

                <a href="#inicio" className="navbar__logo">
                    VEXEL
                </a>

                <div className="navbar__links">
                    <a href="#servicios">{text.servicios}</a>
                    <a href="#portafolio">{text.portafolio}</a>
                    {marcas.length > 0 && (
                        <a href="#clientes">{text.clientes}</a>
                    )}
                    <a href="#proceso">{text.proceso}</a>
                    <a href="#contacto">{text.contacto}</a>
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
                >
                    ☰
                </button>

            </nav>
        </header>
    );
}

export default Navbar;