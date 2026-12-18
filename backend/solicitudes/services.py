from solicitudes.models import Solicitud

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