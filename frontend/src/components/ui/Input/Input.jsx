import { useId } from "react"
import { CircleAlert } from "lucide-react"
import style from "./Input.module.css"

/**
 * Campo de texto reutilizable con etiqueta y mensaje de error.
 *
 * - label: texto de la etiqueta (obligatorio por accesibilidad).
 * - error: mensaje de error; si existe, el campo se marca en rojo.
 *   Acepta un texto o la lista que devuelve DRF (["Este campo es obligatorio."]).
 * - Cualquier otra prop (type, value, onChange, placeholder, maxLength…) pasa al <input>.
 */
export default function Input({ label, error, id, className = "", ...props }) {
    // Si no se recibe un id, se genera uno único para enlazar label, input y error
    const idGenerado = useId()
    const idInput = id ?? idGenerado
    const idError = `${idInput}-error`

    const mensajeError = Array.isArray(error) ? error[0] : error

    return (
        <div className={style.campo}>
            <label htmlFor={idInput} className={style.label}>{label}</label>
            <input
                id={idInput}
                className={`${style.input} ${mensajeError ? style.invalido : ""} ${className}`}
                aria-invalid={mensajeError ? "true" : "false"}
                aria-describedby={mensajeError ? idError : undefined}
                {...props}
            />
            {mensajeError && (
                <p id={idError} className={style.error}>
                    <CircleAlert size={16} aria-hidden="true" />
                    {mensajeError}
                </p>
            )}
        </div>
    )
}
