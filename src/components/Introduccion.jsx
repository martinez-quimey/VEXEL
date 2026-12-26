
import translations from "../Services/translations/translationsIntroduccion";

import "../Styles/Introduccion.css";

function Introduccion({ language }) {

    const text = translations[language].introduccion;

    return (
        <section id="inicio" className="introduccion">

            <div className="introduccion-contenido">

                <span className="introduccion-etiqueta">
                    {text.etiqueta}
                </span>

                <h1 className="introduccion-titulo">
                    {text.titulo.map((linea, index) => (
                        <span
                            key={index}
                            className={index >= 2 ? "introduccion-acento" : ""}
                        >
                            {linea}
                        </span>
                    ))}
                </h1>

                <p className="introduccion-descripcion">
                    {text.descripcion}
                </p>

            </div>

            <a href="#servicios" className="introduccion-explorar">
                {text.explorar}
            </a>

            <span className="introduccion-flecha" aria-hidden="true">
                ▼
            </span>

        </section>
    );
}

export default Introduccion;
