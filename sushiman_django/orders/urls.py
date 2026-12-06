from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter

app_name = 'orders'

router = DefaultRouter()

router.register(r'consumo', views.ConsumoViewSet, basename='consumo-pedido')
router.register(r'pedido', views.PedidoClienteViewSet, basename='cliente-pedido')
router.register(r'admin/pedido', views.PedidoAdminViewSet, basename='admin-pedido')

urlpatterns = [
    path('', include(router.urls))
]