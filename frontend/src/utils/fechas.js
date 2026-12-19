export function formatearFecha(fechaIso, conHora = false) {
    if (!fechaIso) return ""

    const fecha = new Date(fechaIso)
    if (Number.isNaN(fecha.getTime())) return ""

    const opciones = {
        timeZone: "America/Bogota",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    }

    if (conHora) {
        opciones.hour = "numeric"
        opciones.minute = "2-digit"
        opciones.hour12 = true
    }

    return new Intl.DateTimeFormat("es-CO", opciones).format(fecha)
}
