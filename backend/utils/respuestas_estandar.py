from rest_framework.views import Response
from rest_framework import status

def respuesta_ok(*, mensaje, data : dict, status_code = status.HTTP_200_OK):
    
    return Response({
        "mensaje":mensaje,
        "status" : status_code,
        "data" : data
        },status=status_code)
    
def respuesta_error(*, errores, mensaje = "Error en el envío de los datos", status_code = status.HTTP_400_BAD_REQUEST):
    
    return Response({
        "mensaje" : mensaje,
        "errores" : errores,
        "status": status_code
    },status=status_code)