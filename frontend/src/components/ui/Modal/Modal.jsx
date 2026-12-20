import style from "./Modal.module.css"
import { X } from "lucide-react"
import Button from "../Button/Button"

export function Modal({ children, title, cerrarModal }) {

    return (
        <div className={style.overlay}>
            <div className={style.containerModal}>
                <div className={style.header}>
                    <h2>{title}</h2>
                    <Button type="button" className={style.cerrar} onClick={cerrarModal} aria-label="Cerrar">
                        <X size={20} aria-hidden="true" />
                    </Button>
                </div>
                <div className={style.container}>
                    {children}
                </div>
            </div>
        </div>
    )
}