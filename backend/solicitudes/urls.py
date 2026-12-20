"""
Definir endpoints
"""

from django.urls import path
from solicitudes.views import SolicitudListView,SolicitudDetailView,CambiarEstadoSolicitudView

urlpatterns = [
    #crear y obtener solicitudes
    path("",SolicitudListView.as_view(),name="solicitud-list"),
    #Editar,eliminar y obtener una solicitud
    path("<int:id_solicitud>/",SolicitudDetailView.as_view(),name="solicitud-detail"),
    #cambiar estado de una solicitud
    path("<int:id_solicitud>/cambiar_estado/",CambiarEstadoSolicitudView.as_view(),name="cambiar-estado-solicitud")
]