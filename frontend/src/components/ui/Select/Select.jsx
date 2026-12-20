import { useId } from "react"
import style from "./Select.module.css"

export default function Select({ label, opciones, placeholder, id, className = "", ...props }) {
    const idGenerado = useId()
    const idSelect = id ?? idGenerado

    return (
        <div className={style.campo}>
            {label && <label htmlFor={idSelect} className={style.label}>{label}</label>}
            <select id={idSelect} className={`${style.select} ${className}`} {...props}>
                {placeholder && <option value="">{placeholder}</option>}
                {Object.entries(opciones).map(([valor, texto]) => (
                    <option key={valor} value={valor}>{texto}</option>
                ))}
            </select>
        </div>
    )
}
