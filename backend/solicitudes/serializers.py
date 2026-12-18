from rest_framework import serializers
from django.utils import timezone
from solicitudes.models import Solicitud

class SolicitudSalidaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Solicitud
        fields = [
            'id', 'nombre_solicitante', 'descripcion_solicitud',
            'categoria', 'fecha_solicitud', 'estado',
        ]
        
class SolicitudEntradaSerializer(serializers.Serializer):
    
    nombre_solicitante = serializers.CharField(max_length=60)
    descripcion_solicitud = serializers.CharField()
    fecha_solicitud = serializers.DateTimeField(required=False)
    estado = serializers.ChoiceField(required=False,choices=Solicitud.Estado.choices)
    categoria = serializers.ChoiceField(choices=Solicitud.Categoria.choices)
    
    def validate_fecha_solicitud(self,value):
        
        if value > timezone.now():
            raise serializers.ValidationError("La fecha de la solicitud no puede ser futura")
        
        return value