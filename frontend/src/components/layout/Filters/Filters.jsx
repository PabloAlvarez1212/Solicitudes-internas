import style from "./Filters.module.css"
import { ESTADOS,CATEGORIAS } from "../../../constants/solicitudes"
import Button from "../../ui/Button/Button"
import { Search } from "lucide-react"

export default function Filters({ estado, cambiarEstado }) {

    const OpcionesEstado = [["", "Todo"], ...Object.entries(ESTADOS)]
    const OpcionesCategoria = Object.entries(CATEGORIAS)

    return (
        <div className={style.containerMain}>
            <section className={style.headerFilters}>
                <ul>
                    {OpcionesEstado.map(([valor, texto]) => (
                        <li key={valor || "todo"}>
                            <Button
                                onClick={() => cambiarEstado(valor)}
                                type="button"
                                className={estado === valor ? style.activo : ""}
                            >{texto}</Button>
                        </li>
                    ))}
                </ul>
            </section>
            <section className={style.busqueda}>
                <div className={style.campoBusqueda}>
                    <input placeholder="Busca por nombre del solicitante" />
                    <Search size={20} className={style.iconSearch} />
                </div>
                <select className={style.select}>
                    <option value="">Seleccione una categoria</option>
                    {OpcionesCategoria.map(([valor,texto]) => (
                        <option key={valor} value={valor}>{texto}</option>
                    ))}
                </select>
            </section>
        </div>
    )
}