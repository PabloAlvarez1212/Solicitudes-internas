from django.urls import path
from solicitudes.views import SolicitudListView

urlpatterns = [
    #crear y obtener solicitudes
    path("",SolicitudListView.as_view(),name="solicitud-list")
]