# myauth/urls.py (archivo de URLs principal)

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('', include('mylog.urls', namespace='mylog')),  # Primero las URLs de la app
    path('admin/', admin.site.urls),  # Después el admin de Django
]

