import Input from "../../ui/Input/Input"
import style from "./Form.module.css"
import { ESTADOS, CATEGORIAS } from "../../../constants/solicitudes"
import Button from "../../ui/Button/Button"
import { useState } from "react"
import Swal from "sweetalert2"
import { obtenerError } from "../../../utils/errores"

const dataVacia = {
    nombre_solicitante: "",
    descripcion_solicitud: "",
    categoria: "",
    estado: "PENDIENTE",
}

export default function Form({ guardarSolicitud, cerrarModal, solicitud_inicial }) {

    const [data, setData] = useState
        (solicitud_inicial ? {
            nombre_solicitante: solicitud_inicial.nombre_solicitante,
            descripcion_solicitud: solicitud_inicial.descripcion_solicitud,
            categoria: solicitud_inicial.categoria,
            estado: solicitud_inicial.estado,
        }:dataVacia)

    const handleChange = (e) => {
        const { name, value } = e.target
        setData({ ...data, [name]: value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await guardarSolicitud(data)
            cerrarModal()
            Swal.fire({
                icon: "success",
                title: solicitud_inicial ? "Solicitud actualizada" : "Solicitud creada",
                timer: 1800,
                showConfirmButton: false,
            })
        } catch (error) {
            Swal.fire({ icon: "error", title: "Revisa los datos", text: obtenerError(error) })
        }
    }

    return (
        <form onSubmit={handleSubmit} className={style.form}>
            <div className={style.container1}>
                <div className={style.input}>
                    <Input value={data.nombre_solicitante} label="Nombre del solicitante" name="nombre_solicitante" id="nombre" placeholder="Pablo Alvarez" onChange={handleChange} />
                </div>
                <div className={style.input}>
                    <label id="descripcion" name="descripcion">Descripción</label>
                    <textarea onChange={handleChange} value={data.descripcion_solicitud} className={style.descripcion} name="descripcion_solicitud" id="descripcion" placeholder="Que necesita y desde cuando" />
                </div>
            </div>
            <div className={style.container2}>
                <div className={style.containerSelect}>
                    <label name="categoria" id="categoria">Categoria</label>
                    <select onChange={handleChange} value={data.categoria} name="categoria" className={style.select}>
                        <option value="">Selecciona una categoria</option>
                        {Object.entries(CATEGORIAS).map(([valor, texto]) => (
                            <option key={valor} value={valor}>{texto}</option>
                        ))}
                    </select>
                </div>
                {solicitud_inicial && (
                    <div className={style.containerSelect}>
                        <label name="categoria" id="categoria">Estado</label>
                        <select onChange={handleChange} value={data.estado} name="estado" className={style.select}>
                            {Object.entries(ESTADOS).map(([valor, texto]) => (
                                <option key={valor} value={valor}>{texto}</option>
                            ))}
                        </select>
                    </div>
                )}
            </div>
            <div className={style.btns}>
                <Button className={style.btnCancelar} type="button" onClick={cerrarModal}>Cancelar</Button>
                <Button className={style.btn} type="submit">{solicitud_inicial ? "Guardar cambios" : "Guardar solicitud"}</Button>
            </div>
        </form>
    )
}