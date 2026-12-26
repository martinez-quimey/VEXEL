
import { useState } from "react";

import portafolio from "../Services/Portafolio";
import translations from "../Services/translations/translationsPortafolio";

import "../Styles/Portafolio.css";

const imagenes = import.meta.glob("../assets/*", {
    eager: true,
    query: "?url",
    import: "default"
});

function Portafolio({ language }) {

    const text = translations[language].portafolio;

    const [filtroActivo, setFiltroActivo] = useState("todos");

    const categorias = [
        "todos",
        "branding",
        "web",
        "PACKAGING"
    ];

    const proyectosFiltrados = portafolio.filter((proyecto) => {
        return filtroActivo === "todos" ||
            proyecto.categoria === filtroActivo;
    });

    return (
        <section id="portafolio" className="portafolio">

            <div className="portafolio-contenedor">

                {/* Encabezado */}
                <div className="portafolio-encabezado">

                    <div className="portafolio-titulo">

                        <span className="portafolio-etiqueta">
                            {text.etiqueta}
                        </span>

                        <h2>{text.titulo}</h2>

                    </div>

                    {/* Filtros */}
                    <div className="portafolio-filtros">

                        {categorias.map((categoria) => (
                            <button
                                key={categoria}
                                className={`portafolio-filtro ${
                                    filtroActivo === categoria ? "activo" : ""
                                }`}
                                onClick={() => setFiltroActivo(categoria)}
                            >
                                {text.categorias[categoria] ||
                                    categoria.toUpperCase()}
                            </button>
                        ))}

                    </div>

                </div>

                {/* Proyectos */}
                <div className="portafolio-grid">

                    {proyectosFiltrados.map((proyecto) => {

                        const imagen = proyecto.imagen
                            ? imagenes[`../assets/${proyecto.imagen}`]
                            : null;

                        return (
                            <article
                                className="proyecto-card"
                                key={proyecto.id}
                            >

                                {/* Vista previa */}
                                <div className={`proyecto-vista ${proyecto.categoria}`}>

                                    <span className="proyecto-categoria">
                                        {text.categorias[proyecto.categoria] ||
                                            proyecto.categoria.toUpperCase()}
                                    </span>

                                    {imagen ? (
                                        <img
                                            src={imagen}
                                            alt={proyecto.titulo[language]}
                                        />
                                    ) : (
                                        <div className="proyecto-vista-titulo">
                                            {proyecto.titulo[language]}
                                        </div>
                                    )}

                                </div>

                                {/* Información */}
                                <div className="proyecto-contenido">

                                    <div className="proyecto-informacion">

                                        <h3>
                                            {proyecto.titulo[language]}
                                        </h3>

                                        <p>
                                            {proyecto.texto[language]}
                                        </p>

                                    </div>

                                    {/* Etiquetas */}
                                    <div className="proyecto-tags">

                                        {proyecto.tags[language].map((tag) => (
                                            <span key={tag}>
                                                {tag}
                                            </span>
                                        ))}

                                    </div>

                                    {/* Enlace opcional */}
                                    {proyecto.link && (
                                        <a
                                            href={proyecto.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="proyecto-enlace"
                                        >
                                            {text.consultar || "Ver más"} →
                                        </a>
                                    )}

                                </div>

                            </article>
                        );
                    })}

                </div>

                {/* Sin resultados */}
                {proyectosFiltrados.length === 0 && (
                    <p className="portafolio-vacio">
                        {text.sinProyectos}
                    </p>
                )}

            </div>

        </section>
    );
}

export default Portafolio;
