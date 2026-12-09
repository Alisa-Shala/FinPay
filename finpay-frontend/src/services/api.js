
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5186/api",
    headers: {
        "Content-Type": "application/json",
    },
});

export const getPayments = () => api.get("/Payments");
export const getMerchants = () => api.get("/Merchants");

export default api;
