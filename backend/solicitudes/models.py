from django.db import models
from django.db.models import Q 
from django.utils import timezone

class Solicitud(models.Model):
    
    class Estado(models.TextChoices):
        PENDIENTE = 'PENDIENTE', 'Pendiente'
        EN_PROCESO = 'EN_PROCESO', 'En proceso'
        FINALIZADA = 'FINALIZADA', 'Finalizada'
    
    class Categoria(models.TextChoices):
        SOPORTE = "SOPORTE","Soporte"
        RRHH = "RRHH","RRHH"
        ADMINISTRATIVA = 'ADMINISTRATIVA', 'Administrativa y contable'
    
    nombre_solicitante =  models.CharField(max_length=60)
    descripcion_solicitud = models.TextField()
    fecha_solicitud =  models.DateTimeField(default=timezone.now)
    estado = models.CharField(max_length=20,default=Estado.PENDIENTE,choices=Estado.choices)
    categoria = models.CharField( max_length=50 ,choices=Categoria.choices)
    
    class Meta:
        verbose_name = "Solicitud"
        verbose_name_plural = 'Solicitudes'
        ordering = ['-fecha_solicitud']