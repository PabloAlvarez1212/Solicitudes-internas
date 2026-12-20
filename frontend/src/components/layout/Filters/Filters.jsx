import style from "./Filters.module.css"
import { ESTADOS,CATEGORIAS } from "../../../constants/solicitudes"
import Button from "../../ui/Button/Button"
import Select from "../../ui/Select/Select"
import { Search } from "lucide-react"

export default function Filters({ filtros, setFiltros }) {

    const OpcionesEstado = [["", "Todo"], ...Object.entries(ESTADOS)]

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
                <Select
                    name="categoria"
                    value={filtros.categoria}
                    onChange={handleChange}
                    opciones={CATEGORIAS}
                    placeholder="Todas las categorías"
                    aria-label="Filtrar por categoría"
                    className={style.select}
                />
            </section>
        </div>
    )
}