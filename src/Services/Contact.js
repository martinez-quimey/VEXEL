
import api from "./Api";
import translations from "./translations";

export const sendContact = async (contactData, language) => {
    const text = translations[language].erroresContacto;

    const errores = {
        es: {
            timeout: "El servidor tardó demasiado en responder. Intentá nuevamente.",
            conexion: "No se pudo conectar con Cloudflare. Comprobá tu conexión o intentá más tarde.",
            cors: "No se pudo completar la conexión con la API. Puede haber un problema de configuración CORS.",
            ruta: "La ruta de contacto no existe. Revisá la configuración del backend.",
            metodo: "El servidor no permite este tipo de solicitud.",
            limite: "Se enviaron demasiadas solicitudes. Esperá un momento antes de volver a intentar.",
            datos: "Los datos enviados no son válidos. Revisá los campos del formulario.",
            tamano: "La solicitud supera el tamaño permitido.",
            noAutorizado: "La solicitud no está autorizada.",
            prohibido: "El servidor rechazó la solicitud por falta de permisos.",
            servidor: "Cloudflare Worker encontró un error interno al procesar la solicitud.",
            gateway: "Cloudflare recibió una respuesta inválida del servicio de correo.",
            caido: "El servicio de correo no está disponible temporalmente.",
            cf520: "Cloudflare recibió un error desconocido del servidor.",
            cf521: "El servidor de origen rechazó la conexión.",
            cf522: "Cloudflare no pudo establecer conexión con el servidor de origen.",
            cf523: "Cloudflare no pudo encontrar el servidor de origen.",
            cf524: "El servidor tardó demasiado en responder a Cloudflare.",
            cf525: "Falló la negociación SSL entre Cloudflare y el servidor.",
            cf526: "Cloudflare detectó un certificado SSL inválido.",
            desconocido: "Ocurrió un error inesperado al enviar tu solicitud."
        },

        en: {
            timeout: "The server took too long to respond. Please try again.",
            conexion: "Could not connect to Cloudflare. Check your connection or try again later.",
            cors: "The connection to the API could not be completed. There may be a CORS configuration issue.",
            ruta: "The contact route does not exist. Check the backend configuration.",
            metodo: "The server does not allow this request method.",
            limite: "Too many requests. Please wait before trying again.",
            datos: "The submitted data is invalid. Check the form fields.",
            tamano: "The request exceeds the allowed size.",
            noAutorizado: "The request is not authorized.",
            prohibido: "The server rejected the request due to insufficient permissions.",
            servidor: "The Cloudflare Worker encountered an internal error while processing the request.",
            gateway: "Cloudflare received an invalid response from the email service.",
            caido: "The email service is temporarily unavailable.",
            cf520: "Cloudflare received an unknown server error.",
            cf521: "The origin server refused the connection.",
            cf522: "Cloudflare could not establish a connection to the origin server.",
            cf523: "Cloudflare could not reach the origin server.",
            cf524: "The origin server took too long to respond to Cloudflare.",
            cf525: "The SSL handshake between Cloudflare and the server failed.",
            cf526: "Cloudflare detected an invalid SSL certificate.",
            desconocido: "An unexpected error occurred while sending your request."
        }
    };

    const mensajes = errores[language] || errores.es;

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
            if (apiMessage && text.mensajesApi[apiMessage]) {
                throw new Error(text.mensajesApi[apiMessage]);
            }

            // 2. Errores HTTP específicos.
            switch (status) {

                case 400:
                    throw new Error(
                        apiMessage || mensajes.datos
                    );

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
                    throw new Error(
                        apiMessage || mensajes.desconocido
                    );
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
