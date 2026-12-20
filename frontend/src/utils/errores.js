export function obtenerError(error) {
    // Sin respuesta: el servidor está apagado, no hay red o CORS bloqueó la petición
    if (!error?.response) {
        return "No se pudo conectar con el servidor. Intenta de nuevo."
    }

    const { mensaje, errores } = error.response.data ?? {}

    if (errores) {
        const mensajesPrimerCampo = Object.values(errores)[0]
        return mensajesPrimerCampo[0]
    }

    return mensaje ?? "Ocurrió un error inesperado."
}
