#Respuestas estándar de éxito o de error

from rest_framework.views import Response
from rest_framework import status

def respuesta_ok(*, mensaje, data : dict = None, status_code = status.HTTP_200_OK):
    
    if data is None:
        return Response({"mensaje" : mensaje},status=status_code)
    else:
        return Response({"mensaje": mensaje, "data": data},status=status_code)
    
    
def respuesta_error(*, errores = None, mensaje = "Error en el envío de los datos", status_code = status.HTTP_400_BAD_REQUEST):
    
    if errores is None:    
        return Response({"mensaje":mensaje}, status=status_code)
    else:
        return Response({"mensaje":mensaje,"errores":errores}, status=status_code)  