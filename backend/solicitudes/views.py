"""
La vista es la encargada de recibir las peticiones y responder
"""

from rest_framework.views import APIView
from solicitudes.services import crear_solicitud_services,listar_solicitudes_services,obtener_solicitud_services,cambiar_estado_solicitud_services,eliminar_solicitud_services,actualizar_solicitud_services
from solicitudes.serializers import SolicitudEntradaSerializer,SolicitudSalidaSerializer,CambiarEstadoSolicitudSerializer
from utils.respuestas_estandar import respuesta_error,respuesta_ok
from rest_framework import status

class SolicitudListView(APIView):
    
    def post(self,request):
        
        serializer_entrada = SolicitudEntradaSerializer(data=request.data)
        
        if not serializer_entrada.is_valid():
            return respuesta_error(errores=serializer_entrada.errors)
        
        solicitud = crear_solicitud_services(serializer_entrada.validated_data)
        
        serializer_salida =  SolicitudSalidaSerializer(solicitud)
        
        return respuesta_ok(mensaje="Solicitud creada correctamente",data=serializer_salida.data,status_code=status.HTTP_201_CREATED)
    
    def get(self,request):
        
        nombre = request.query_params.get("nombre")
        estado = request.query_params.get("estado")
        categoria = request.query_params.get("categoria")
        
        solicitudes = listar_solicitudes_services(nombre=nombre,estado=estado,categoria=categoria)
        
        serializer_salida = SolicitudSalidaSerializer(solicitudes,many=True)
        
        return respuesta_ok(mensaje="Solicitudes obtenidas con éxito",data=serializer_salida.data)

class SolicitudDetailView(APIView):
    
    def get(self,request,id_solicitud):
        
        solicitud = obtener_solicitud_services(id_solicitud)
        
        serializer_salida = SolicitudSalidaSerializer(solicitud)
        
        return respuesta_ok(mensaje="Solicitud obtenida correctamente",data=serializer_salida.data)
        
    def delete(self,request,id_solicitud):
        
        eliminar_solicitud_services(id_solicitud)
        
        return respuesta_ok(mensaje="Solicitud eliminada correctamente")
    
    def patch(self, request, id_solicitud):

        serializer_entrada = SolicitudEntradaSerializer(data=request.data, partial=True)

        if not serializer_entrada.is_valid():
            return respuesta_error(errores=serializer_entrada.errors)

        solicitud = actualizar_solicitud_services(id_solicitud, serializer_entrada.validated_data)

        serializer_salida = SolicitudSalidaSerializer(solicitud)

        return respuesta_ok(mensaje="Solicitud actualizada correctamente", data=serializer_salida.data)
    
class CambiarEstadoSolicitudView(APIView):
    
    def patch(self,request,id_solicitud):
        
        serializer_entrada = CambiarEstadoSolicitudSerializer(data=request.data)
        
        if not serializer_entrada.is_valid():
            return respuesta_error(errores=serializer_entrada.errors)
        
        solicitud = cambiar_estado_solicitud_services(id_solicitud,serializer_entrada.validated_data["estado"])
        
        serializer_salida = SolicitudSalidaSerializer(solicitud)
        
        return respuesta_ok(mensaje="Estado de la solicitud cambiado correctamente",data=serializer_salida.data)    