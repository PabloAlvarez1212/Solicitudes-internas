from rest_framework.exceptions import ValidationError
from rest_framework.views import exception_handler
from utils.respuestas_estandar import respuesta_error

#Unifica casi todos los formatos de DRF usando el helper respuesta_error.
#Nota: formatea casi todos los errores a excepción de un error 500
def manejador_excepciones(exc, context):
    response = exception_handler(exc, context)

    if response is None:
        return None

    if isinstance(exc, ValidationError):
        return respuesta_error(errores=response.data, status_code=response.status_code)

    return respuesta_error(mensaje=str(exc.detail), status_code=response.status_code)