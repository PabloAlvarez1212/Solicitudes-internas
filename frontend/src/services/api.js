import axios from "axios"
const API_URL = "http://127.0.0.1:8000/api/solicitudes/"

const api = axios.create({
  baseURL: API_URL
});

export const listarSolicitudesServices = async (params) => {
    const res = await api.get("",{params})
    return res.data.data
}

export const guardarSolicitudServices = async (data) => {
    const res = await api.post("",data)
    return res.data.data
}

export const actualizarSolicitudServices = async (id_solicitud, data) => {
    const res = await api.patch(`${id_solicitud}/`, data)
    return res.data.data
}

export const eliminarSolicitudServices = async (id_solicitud) => {
    await api.delete(`${id_solicitud}/`)
}