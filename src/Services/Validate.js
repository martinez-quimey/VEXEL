import api from "./Api";

export const sendContact = async (contactData) => {
    const response = await api.post("/api/contact", contactData);

    return response.data;
};