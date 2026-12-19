import { useEffect, useState } from "react";
import { listarSolicitudesServices } from "../services/api";

export default function useSolicitudes(){

    const [solicitudes,setSolicitudes] = useState([])

    const cargarSolicitudes = async () => {
        try{
            const data = await listarSolicitudesServices()
            setSolicitudes(data)
        }
        catch(e){
            console.log(e)
        }
    }

    useEffect(()=>{
        cargarSolicitudes()
    },[])
    
    return {solicitudes}
}