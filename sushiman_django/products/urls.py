from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter

app_name = 'products'

router = DefaultRouter()
router.register(r'cardapio/produtos', views.ProdutoCardapioViewSet, basename='cardapio-produtos')
router.register(r'admin/produtos', views.ProdutoAdminViewSet, basename='admin-produtos')

urlpatterns = [
    path('', include(router.urls))
]