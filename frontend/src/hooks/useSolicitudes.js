import { useEffect, useState } from "react";
import { guardarSolicitudServices, listarSolicitudesServices, eliminarSolicitudServices, actualizarSolicitudServices } from "../services/api";

export default function useSolicitudes(filtros){

    const [solicitudes,setSolicitudes] = useState([])

    const cargarSolicitudes = async () => {
        try{
            const data = await listarSolicitudesServices(filtros)
            setSolicitudes(data)
        }
        catch(e){
            console.log(e)
        }
    }

    const guardarSolicitud = async (data) => {
        await guardarSolicitudServices(data)
        await cargarSolicitudes()
    }

    const actualizarSolicitud = async (id_solicitud, data) => {
        await actualizarSolicitudServices(id_solicitud, data)
        await cargarSolicitudes()
    }

    const eliminarSolicitud = async (id_solicitud) => {
        await eliminarSolicitudServices(id_solicitud)
        await cargarSolicitudes()
    }

    useEffect(()=>{
        cargarSolicitudes()
    },[filtros.nombre, filtros.estado, filtros.categoria]) //carga la lista de solicitudes cada que cambia un filtro
    
    return { solicitudes, guardarSolicitud, actualizarSolicitud, eliminarSolicitud }
}