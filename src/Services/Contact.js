import api from "./Api";
import translations from "./translations/translationsContact";

export const sendContact = async (contactData, language) => {
    const mensajes = translations[language] || translations.es;

    try {
        const response = await api.post("/api/contact", contactData);

        return response.data;

    } catch (error) {

        // 1. La solicitud llegó al servidor, pero recibió un error HTTP.
        if (error.response) {

            const status = error.response.status;
            const data = error.response.data;

            // Intentamos recuperar el mensaje enviado por el backend.
            const apiMessage =
                typeof data === "string"
                    ? data
                    : data?.message || data?.error;

            // Si el backend devuelve un mensaje conocido,
            // utilizamos su traducción.
            if (apiMessage && mensajes.mensajesApi[apiMessage]) {
                throw new Error(mensajes.mensajesApi[apiMessage]);
            }

            // 2. Errores HTTP específicos.
            switch (status) {

                case 400:
                    throw new Error(apiMessage || mensajes.datos);

                case 401:
                    throw new Error(mensajes.noAutorizado);

                case 403:
                    throw new Error(mensajes.prohibido);

                case 404:
                    throw new Error(mensajes.ruta);

                case 405:
                    throw new Error(mensajes.metodo);

                case 413:
                    throw new Error(mensajes.tamano);

                case 429:
                    throw new Error(mensajes.limite);

                case 500:
                    throw new Error(mensajes.servidor);

                case 502:
                    throw new Error(mensajes.gateway);

                case 503:
                case 504:
                    throw new Error(mensajes.caido);

                case 520:
                    throw new Error(mensajes.cf520);

                case 521:
                    throw new Error(mensajes.cf521);

                case 522:
                    throw new Error(mensajes.cf522);

                case 523:
                    throw new Error(mensajes.cf523);

                case 524:
                    throw new Error(mensajes.cf524);

                case 525:
                    throw new Error(mensajes.cf525);

                case 526:
                    throw new Error(mensajes.cf526);

                default:
                    throw new Error(apiMessage || mensajes.desconocido);
            }
        }

        // 3. La solicitud superó el tiempo de espera.
        if (
            error.code === "ECONNABORTED" ||
            error.code === "ETIMEDOUT"
        ) {
            throw new Error(mensajes.timeout);
        }

        // 4. No hubo respuesta: conexión, CORS, DNS, etc.
        if (error.request || error.code === "ERR_NETWORK") {

            const esCors =
                error.message?.toLowerCase().includes("cors");

            throw new Error(
                esCors ? mensajes.cors : mensajes.conexion
            );
        }

        // 5. Error al preparar la solicitud.
        throw new Error(
            error.message || mensajes.desconocido
        );
    }
};