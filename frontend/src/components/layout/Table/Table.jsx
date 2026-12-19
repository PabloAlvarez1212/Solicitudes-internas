import { Pencil, Trash2, ChevronDown } from "lucide-react"
import { formatearFecha } from "../../../utils/fechas"
import style from "./Table.module.css"

// Textos visibles para los valores que maneja el backend (TextChoices).
const CATEGORIAS = {
    SOPORTE: "Soporte",
    RRHH: "RRHH",
    ADMINISTRATIVA: "Administrativa y contable",
}

const ESTADOS = {
    PENDIENTE: "Pendiente",
    EN_PROCESO: "En proceso",
    FINALIZADA: "Finalizada",
}

export default function Tabla({ solicitudes }) {
    return (
        <div className={style.container}>
            <table className={style.table}>
                <thead>
                    <tr>
                        <th>Solicitante</th>
                        <th>Descripción</th>
                        <th>Categoría</th>
                        <th>Fecha</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {solicitudes.map((solicitud) => (
                        <tr>
                            <td>{solicitud.nombre_solicitante}</td>
                            <td>{solicitud.descripcion_solicitud}</td>
                            <td><span className={style.categoria}>{CATEGORIAS[solicitud.categoria]}</span></td>
                            <td>{formatearFecha(solicitud.fecha_solicitud,true)}</td>
                            <td><span className={`${style.estado} ${style[solicitud.estado]}`}>{ESTADOS[solicitud.estado]}</span></td>
                            <td className={style.acciones}>
                                <Pencil size={20}/>
                                <Trash2 size={20} color="#B3261E"/>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
