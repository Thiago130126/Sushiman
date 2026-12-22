from rest_framework.viewsets import ModelViewSet
from accounts.authentication import CookieJWTAuthentication
from rest_framework.permissions import IsAdminUser
from . import models
from . import serializers
from django.db.models import ProtectedError
from rest_framework import status
from rest_framework.response import Response

# Create your views here.

# Sim, essas 5 linhas são o CRUD completo da tabela ingredientes, 2 rotas GET, POST, PUT, PATCH, DELETE
class IngredienteCRUDView(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    queryset = models.Ingrediente.objects.all()
    serializer_class = serializers.IngredienteSerializer

    def destroy(self, request, *args, **kwargs):
        try:
            return super().destroy(request, *args, **kwargs)
        except ProtectedError:
            return Response(
                {"erro": "Não é possível excluir este ingrediente porque ele está registrado ou em entradas, perdas ou em receitas."},
                status=status.HTTP_409_CONFLICT
            )

class EntradaEstoqueCRUDView(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = serializers.EntradaEstoqueSerializer
    queryset = models.EntradaEstoque.objects.all()

class PerdaCRUDView(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = serializers.PerdaSerializer
    queryset = models.Perda.objects.all()

class ReceitaCRUDView(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = serializers.ReceitaSerializer
    queryset = models.Receita.objects.all()

# sim, o CRUD das 4 tabelas está escrito entre as linhas 10 e 32
# cada CRUD tem 5 linhas, 20 linhas para fazer os 4.
# Eu ainda to de cara com isso