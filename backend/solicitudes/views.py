from rest_framework.views import APIView
from solicitudes.services import crear_solicitud_services,listar_solicitudes_services
from solicitudes.serializers import SolicitudEntradaSerializer,SolicitudSalidaSerializer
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