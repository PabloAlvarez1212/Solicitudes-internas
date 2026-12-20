import { Pencil, Trash2 } from "lucide-react"
import { formatearFecha } from "../../../utils/fechas"
import style from "./Table.module.css"
import { CATEGORIAS, ESTADOS } from "../../../constants/solicitudes"

export default function Tabla({ solicitudes, editarSolicitud, eliminarSolicitud }) {
    return (
        <div className={style.container}>
            {solicitudes.length > 0 ? (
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
                            <tr key={solicitud.id}>
                                <td>{solicitud.nombre_solicitante}</td>
                                <td>{solicitud.descripcion_solicitud}</td>
                                <td><span className={style.categoria}>{CATEGORIAS[solicitud.categoria]}</span></td>
                                <td>{formatearFecha(solicitud.fecha_solicitud)}</td>
                                <td><span className={`${style.estado} ${style[solicitud.estado]}`}>{ESTADOS[solicitud.estado]}</span></td>
                                <td className={style.acciones}>
                                    <button
                                        type="button"
                                        className={style.icono}
                                        onClick={() => editarSolicitud(solicitud)}
                                        aria-label={`Editar solicitud de ${solicitud.nombre_solicitante}`}
                                    >
                                        <Pencil size={20} aria-hidden="true" />
                                    </button>
                                    <button
                                        type="button"
                                        className={style.icono}
                                        onClick={() => eliminarSolicitud(solicitud)}
                                        aria-label={`Eliminar solicitud de ${solicitud.nombre_solicitante}`}
                                    >
                                        <Trash2 size={20} color="#B3261E" aria-hidden="true" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ):(
                <p className={style.vacio}>No se encontraron solicitudes.</p>
            )}

        </div>
    )
}
