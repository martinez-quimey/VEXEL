import api from "./Api";
import translations from "./translations";

export const sendContact = async (contactData, language) => {
    const text = translations[language].erroresContacto;

    try {
        const response = await api.post("/api/contact", contactData);

        return response.data;

    } catch (error) {
        if (error.response) {
            const data = error.response.data;

            const apiMessage =
                typeof data === "string"
                    ? data
                    : data?.message || data?.error;

            const translatedMessage =
                text.mensajesApi[apiMessage];

            throw new Error(
                translatedMessage ||
                apiMessage ||
                text.errorServidor
            );
        }

        if (error.request) {
            throw new Error(text.errorConexion);
        }

        throw new Error(text.errorSolicitud);
    }
};