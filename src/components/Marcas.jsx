
import marcas from "../Services/Marcas";
import translations from "../Services/translations/translationsMarcas";

import "../Styles/Marcas.css";

const imagenes = import.meta.glob("../assets/*", {
    eager: true,
    query: "?url",
    import: "default"
});

function Marcas({ language }) {

    const text = translations[language].brands;

    if (marcas.length === 0) {
        return null;
    }

    function renderMarca(marca, index, duplicada = false) {
        const imagen = marca.imagen
            ? imagenes[`../assets/${marca.imagen}`]
            : null;

        return (
            <div
                className="marca-sticker-contenedor"
                key={`${marca.id}-${index}`}
                aria-hidden={duplicada ? "true" : undefined}
            >
                <div className={`marca-sticker ${marca.estilo || "blanco"}`}>

                    {imagen ? (
                        <img
                            src={imagen}
                            alt={duplicada ? "" : marca.nombre}
                        />
                    ) : (
                        <>
                            <span className="marca-simbolo">
                                {marca.simbolo || "✦"}
                            </span>

                            <span className="marca-nombre">
                                {marca.nombre}
                            </span>
                        </>
                    )}

                </div>
            </div>
        );
    }

    return (
        <section id="clientes" className="marcas">

            <div className="marcas-encabezado">

                <span className="marcas-etiqueta">
                    {text.etiqueta}
                </span>

                <h2>{text.titulo}</h2>

                <p>{text.descripcion}</p>

            </div>

            <div className="marcas-marquee">

                <div className="marcas-track">

                    {marcas.map((marca, index) =>
                        renderMarca(marca, index)
                    )}

                    {marcas.map((marca, index) =>
                        renderMarca(marca, index, true)
                    )}

                </div>

            </div>

        </section>
    );
}

export default Marcas;
