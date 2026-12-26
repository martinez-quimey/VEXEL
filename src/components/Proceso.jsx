
import translations from "../Services/translations/translationsProceso";

import "../Styles/Proceso.css";

function Proceso({ language }) {
    const text = translations[language].proceso;

    return (
        <section id="proceso" className="proceso">

            <div className="proceso-contenedor">

                <div className="proceso-encabezado">

                    <span className="proceso-etiqueta">
                        {text.etiqueta}
                    </span>

                    <h2>{text.titulo}</h2>

                </div>

                <div className="proceso-grid">

                    {text.pasos.map((paso, index) => (
                        <article
                            className={`proceso-card ${
                                index === 3 ? "destacado" : ""
                            }`}
                            key={paso.numero}
                        >

                            <span className="proceso-nivel">
                                {paso.numero}
                            </span>

                            <h3>{paso.titulo}</h3>

                            <p>{paso.descripcion}</p>

                        </article>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Proceso;
