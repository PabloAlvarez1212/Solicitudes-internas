"""
Archivo encargado de validar los datos de entrada y salida
"""

from rest_framework import serializers
from django.utils import timezone
from solicitudes.models import Solicitud

#Helper para reescribir los mensajes de validación.
#Se reutiliza en cada campo
def mensajes_error(campo):
    return {
        "required": f"El campo {campo} es obligatorio.",
        "blank": f"El campo {campo} no puede estar vacío.",
        "null": f"El campo {campo} no puede estar vacío.",
        "max_length": f"El campo {campo} no puede tener más de {{max_length}} caracteres.",
        "invalid_choice": f"Selecciona una opción válida en el campo {campo}.",
        "invalid": f"El campo {campo} no tiene un formato válido.",
    }

#Serializer para definir que datos salen para el cliente.
class SolicitudSalidaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Solicitud
        fields = [
            'id', 'nombre_solicitante', 'descripcion_solicitud',
            'categoria', 'fecha_solicitud', 'estado',
        ]

#Serializer para validar los datos de entrada.        
class SolicitudEntradaSerializer(serializers.Serializer):
    
    nombre_solicitante = serializers.CharField(
        max_length=60,
        error_messages=mensajes_error("nombre del solicitante"),
    )
    descripcion_solicitud = serializers.CharField(
        error_messages=mensajes_error("descripción"),
    )
    categoria = serializers.ChoiceField(
        choices=Solicitud.Categoria.choices,
        error_messages=mensajes_error("categoría"),
    )
    estado = serializers.ChoiceField(
        default=Solicitud.Estado.PENDIENTE,
        choices=Solicitud.Estado.choices,
        error_messages=mensajes_error("estado"),
    )
    fecha_solicitud = serializers.DateTimeField(
        default=timezone.now,
        error_messages=mensajes_error("fecha de la solicitud"),
    )
    
    def validate_fecha_solicitud(self,value):
        
        if value > timezone.now():
            raise serializers.ValidationError("La fecha de la solicitud no puede ser futura.")
        
        return value

#Serializer para validar los datos de entrada al cambiar el estado de la solicitud    
class CambiarEstadoSolicitudSerializer(serializers.Serializer):
    
    estado = serializers.ChoiceField(
        choices=Solicitud.Estado.choices,
        error_messages=mensajes_error("estado"),
    )