
import axios from "axios";

const api = axios.create({
    baseURL: "https://vexel-backend.vexel-api.workers.dev",
});

export default api;
