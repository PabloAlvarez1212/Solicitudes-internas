"""
Lógica de negocio y consulta a la base de datos
"""

from solicitudes.models import Solicitud
from rest_framework.exceptions import NotFound

def crear_solicitud_services(data:dict):
    
    solicitud = Solicitud.objects.create(
        nombre_solicitante = data["nombre_solicitante"],
        descripcion_solicitud = data["descripcion_solicitud"],
        estado = data["estado"],
        categoria = data["categoria"],
        fecha_solicitud = data["fecha_solicitud"]
    )
    
    return solicitud

def listar_solicitudes_services(nombre = None, estado = None, categoria = None):
    
    solicitudes = Solicitud.objects.all()
    
    if nombre:
        solicitudes = solicitudes.filter(nombre_solicitante__icontains=nombre)
    
    if estado:
        solicitudes = solicitudes.filter(estado=estado)
        
    if categoria:
        solicitudes = solicitudes.filter(categoria=categoria)
        
    return solicitudes

def obtener_solicitud_services(id_solicitud:int):
    
    solicitud = Solicitud.objects.filter(id=id_solicitud).first()
    
    if not solicitud:
        raise NotFound("La solicitud no existe")
    
    return solicitud

def eliminar_solicitud_services(id_solicitud:int):
    
    solicitud = obtener_solicitud_services(id_solicitud)
    
    solicitud.delete()

def cambiar_estado_solicitud_services(id_solicitud:int,estado:str):
    
    solicitud = obtener_solicitud_services(id_solicitud)
    
    solicitud.estado = estado
    
    solicitud.save(update_fields=["estado"])
    
    return solicitud

def actualizar_solicitud_services(id_solicitud:int,data:dict):
    
    solicitud = obtener_solicitud_services(id_solicitud)
    
    for campo,valor in data.items():
        setattr(solicitud,campo,valor)
    
    solicitud.save()
    
    return solicitud