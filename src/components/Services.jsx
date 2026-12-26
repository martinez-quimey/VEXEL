
import translations from "../Services/translations/translationsServicios";
import "../Styles/Services.css";

function Servicios({ language }) {
    const text = translations[language].servicios;

    const servicios = [
        {
            numero: "01",
            titulo: text.elementos.identidadVisual.titulo,
            descripcion: text.elementos.identidadVisual.descripcion,
            etiquetas: ["LOGOTIPOS", "BRANDBOOK"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="4" width="16" height="16" fill="#D92684" stroke="#23112B" strokeWidth="2" />
                    <rect x="8" y="8" width="8" height="8" fill="#FFCD6D" stroke="#23112B" strokeWidth="2" />
                </svg>
            ),
            color: "amarillo"
        },
        {
            numero: "02",
            titulo: text.elementos.disenoWeb.titulo,
            descripcion: text.elementos.disenoWeb.descripcion,
            etiquetas: ["UI/UX", "LANDING PAGES"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="14" fill="#FFCD6D" stroke="#23112B" strokeWidth="2" />
                    <rect x="3" y="4" width="18" height="4" fill="#4A235A" stroke="#23112B" strokeWidth="1.5" />
                    <path d="M10 10L15 13L12 14L11 16L10 10Z" fill="#23112B" />
                </svg>
            ),
            color: "rosa"
        },
        {
            numero: "03",
            titulo: text.elementos.redesSociales.titulo,
            descripcion: text.elementos.redesSociales.descripcion,
            etiquetas: ["SOCIAL KITS", "MOTION"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <rect x="4" y="5" width="16" height="12" fill="#FF4BB0" stroke="#23112B" strokeWidth="2" />
                    <path d="M8 17L5 21V17H8Z" fill="#FF4BB0" stroke="#23112B" strokeWidth="2" />
                </svg>
            ),
            color: "violeta"
        },
        {
            numero: "04",
            titulo: text.elementos.estrategiaDigital.titulo,
            descripcion: text.elementos.estrategiaDigital.descripcion,
            etiquetas: ["CONSULTORÍA", "CAMPAÑAS"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M4 18L9 13L13 17L20 8" stroke="#D92684" strokeWidth="3" strokeLinecap="square" />
                    <rect x="17" y="6" width="5" height="5" fill="#23112B" />
                </svg>
            ),
            color: "amarillo"
        },
        {
            numero: "05",
            titulo: text.elementos.packaging.titulo,
            descripcion: text.elementos.packaging.descripcion,
            etiquetas: ["PACKAGING", "CATÁLOGOS"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="4" width="18" height="16" fill="#FFFFFF" stroke="#23112B" strokeWidth="2" />
                    <line x1="12" y1="4" x2="12" y2="20" stroke="#23112B" strokeWidth="2" />
                    <rect x="6" y="8" width="4" height="4" fill="#D92684" />
                </svg>
            ),
            color: "rosa-claro"
        },
        {
            numero: "06",
            titulo: text.elementos.desarrolloFrontend.titulo,
            descripcion: text.elementos.desarrolloFrontend.descripcion,
            etiquetas: ["HTML/CSS/JS", "RESPONSIVE"],
            icono: (
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M8 7L3 12L8 17" stroke="#FFCD6D" strokeWidth="2.5" strokeLinecap="square" />
                    <path d="M16 7L21 12L16 17" stroke="#FF4BB0" strokeWidth="2.5" strokeLinecap="square" />
                </svg>
            ),
            color: "oscuro"
        }
    ];

    return (
        <section id="servicios" className="servicios">
            <div className="servicios-contenedor">

                <div className="servicios-encabezado">
                    <span className="servicios-etiqueta">
                        {text.etiqueta}
                    </span>

                    <h2>{text.titulo}</h2>
                </div>

                <div className="servicios-grid">
                    {servicios.map((servicio) => (
                        <article
                            className="servicio-card"
                            key={servicio.numero}
                        >
                            <div className="servicio-contenido">

                                <div className="servicio-superior">
                                    <div className={`servicio-icono ${servicio.color}`}>
                                        {servicio.icono}
                                    </div>

                                    <span className="servicio-numero">
                                        {servicio.numero}
                                    </span>
                                </div>

                                <h3>{servicio.titulo}</h3>

                                <p>{servicio.descripcion}</p>

                            </div>

                            <div className="servicio-etiquetas">
                                {servicio.etiquetas.map((etiqueta) => (
                                    <span key={etiqueta}>
                                        {etiqueta}
                                    </span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Servicios;
