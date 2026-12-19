import style from "./Header.module.css"
import Button from "../../ui/Button/Button"

export default function Header() {
    return(
        <header className={style.containerHeader}>
            <div className={style.title}>
                <img src="/gotta_icon.png" alt="Gotta Ingeniería" />
                <h2>Solicitudes internas</h2>
            </div>
            <Button className={style.btn}>Nueva solicitud</Button>
        </header>   
    )
}