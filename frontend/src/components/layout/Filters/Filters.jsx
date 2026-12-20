import style from "./Filters.module.css"
import { ESTADOS,CATEGORIAS } from "../../../constants/solicitudes"
import Button from "../../ui/Button/Button"
import { Search } from "lucide-react"

export default function Filters({ filtros, setFiltros }) {

    const OpcionesEstado = [["", "Todo"], ...Object.entries(ESTADOS)]
    const OpcionesCategoria = Object.entries(CATEGORIAS)

    const handleChange = (e) => {
        const { name, value } = e.currentTarget
        setFiltros({ ...filtros, [name]: value })
    }

    return (
        <div className={style.containerMain}>
            <section className={style.headerFilters}>
                <ul>
                    {OpcionesEstado.map(([valor, texto]) => (
                        <li key={valor || "todo"}>
                            <Button
                                onClick={handleChange}
                                value={valor}
                                name="estado"
                                type="button"
                                className={filtros.estado === valor ? style.activo : ""}
                            >{texto}</Button>
                        </li>
                    ))}
                </ul>
            </section>
            <section className={style.busqueda}>
                <div className={style.campoBusqueda}>
                    <input onChange={handleChange} value={filtros.nombre} name="nombre" placeholder="Busca por nombre del solicitante" />
                    <Search size={20} className={style.iconSearch} />
                </div>
                <select name="categoria" value={filtros.categoria} onChange={handleChange} className={style.select}>
                    <option value="">Todas las categorias</option>
                    {OpcionesCategoria.map(([valor,texto]) => (
                        <option key={valor} value={valor}>{texto}</option>
                    ))}
                </select>
            </section>
        </div>
    )
}