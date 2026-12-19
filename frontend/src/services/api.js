import axios from "axios"
const API_URL = "http://127.0.0.1:8000/api/solicitudes/"

const api = axios.create({
  baseURL: API_URL
});

export const listarSolicitudesServices = async (params) => {
    const res = await api.get("",{params})
    return res.data.data
}