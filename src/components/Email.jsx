
import { useState } from "react";
import { sendContact } from "../Services/Contact";
import translations from "../Services/translations/translationsEmail";
import "../Styles/Email.css";

function Email({ language }) {
    const text = translations[language].email;

    const [formData, setFormData] = useState({
        name: "",
        contactEmail: "",
        service: "",
        request: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            await sendContact(formData, language);

            setMessage(text.exito);

            setFormData({
                name: "",
                contactEmail: "",
                service: "",
                request: ""
            });
        } catch (error) {
            console.error("Error al enviar el formulario:", error);

            setMessage(
                error instanceof Error
                    ? error.message
                    : text.error
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="email-section" id="contacto">
            <div className="email-window">

                <div className="email-window__header">
                    <div className="email-window__dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    <h2>{text.tituloVentana}</h2>

                    <span className="email-window__icon">✉</span>
                </div>

                <div className="email-window__content">

                    <div className="email-intro">
                        <span className="email-tag">{text.etiqueta}</span>

                        <h3>{text.titulo}</h3>

                        <p>{text.descripcion}</p>
                    </div>

                    <form className="email-form" onSubmit={handleSubmit}>

                        <div className="email-form__field">
                            <label htmlFor="name">
                                {text.etiquetaNombre}
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder={text.marcadorNombre}
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="email-form__field">
                            <label htmlFor="contactEmail">
                                {text.etiquetaCorreo}
                            </label>

                            <input
                                type="email"
                                id="contactEmail"
                                name="contactEmail"
                                placeholder="you@email.com"
                                value={formData.contactEmail}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="email-form__field">
                            <label htmlFor="service">
                                {text.etiquetaServicio}
                            </label>

                            <select
                                id="service"
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                required
                            >
                                <option value="">
                                    {text.marcadorServicio}
                                </option>

                                <option value="Identidad Visual">
                                    {text.servicios.identidadVisual}
                                </option>

                                <option value="Diseño Web y UI/UX">
                                    {text.servicios.disenoWeb}
                                </option>

                                <option value="Contenido y Social Media">
                                    {text.servicios.redesSociales}
                                </option>

                                <option value="Estrategia Digital">
                                    {text.servicios.estrategiaDigital}
                                </option>

                                <option value="Packaging y Editorial">
                                    {text.servicios.packaging}
                                </option>

                                <option value="Desarrollo Frontend">
                                    {text.servicios.desarrolloFrontend}
                                </option>

                                <option value="Otro">
                                    {text.servicios.otro}
                                </option>
                            </select>
                        </div>

                        <div className="email-form__field">
                            <label htmlFor="request">
                                {text.etiquetaSolicitud}
                            </label>

                            <textarea
                                id="request"
                                name="request"
                                placeholder={text.marcadorSolicitud}
                                rows="5"
                                value={formData.request}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="email-submit"
                            disabled={loading}
                        >
                            {loading ? text.enviando : text.enviar}
                        </button>

                        {message && (
                            <p className="email-message" role="status">
                                {message}
                            </p>
                        )}

                    </form>
                </div>
            </div>
        </section>
    );
}

export default Email;
