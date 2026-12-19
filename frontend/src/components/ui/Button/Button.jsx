import style from "./Button.module.css"

export default function Button({id,onClick,name,children,className="",variante="primario",...props}){
    return(
        <button className={`${style.button} ${className} ${style[variante]}`} onClick={onClick} id={id} name={name} {...props}>
            {children}
        </button>
    )
}