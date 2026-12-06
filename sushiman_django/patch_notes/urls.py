from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter

app_name = 'patch_notes'

router = DefaultRouter()
router.register(r'patch_notes', views.PatchNoteCRUDViewSet, basename='admin-patch')

urlpatterns = [
    path('', include(router.urls))
]