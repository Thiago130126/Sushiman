from rest_framework.viewsets import ReadOnlyModelViewSet, ModelViewSet
from accounts.authentication import CookieJWTAuthentication
from rest_framework.permissions import AllowAny, IsAdminUser
from .models import Produto
from .serializers import ProdutoAdminSerializer, ProdutoCardapioSerializer

# Create your views here.

# viewset para os usuário verem o catálogo de sushis
class ProdutoCardapioViewSet(ReadOnlyModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [AllowAny]
    serializer_class = ProdutoCardapioSerializer
    queryset = Produto.objects.all()

# viewset para o painel de administrador
class ProdutoAdminViewSet(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = ProdutoAdminSerializer
    queryset = Produto.objects.all()