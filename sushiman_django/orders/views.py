from rest_framework.viewsets import ModelViewSet, ReadOnlyModelViewSet
from .serializers import PedidoSerializer, ConsumoPedidoSerializer
from .models import Pedido, ConsumoPedido
from accounts.authentication import CookieJWTAuthentication
from rest_framework.permissions import IsAdminUser, IsAuthenticated
from rest_framework.decorators import action
from django.db import transaction
from rest_framework.response import Response
from rest_framework import status
from .services import processar_baixa_estoque

# Create your views here.

class ConsumoViewSet(ReadOnlyModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = ConsumoPedidoSerializer
    queryset = ConsumoPedido.objects.select_related('pedido', 'entrada_estoque__ingrediente')

class PedidoClienteViewSet(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]
    serializer_class = PedidoSerializer
    http_method_names = ['get', 'post', 'head', 'options']

    def get_queryset(self):
        return Pedido.objects.filter(cliente=self.request.user).prefetch_related('itens_pedido__produto')

class PedidoAdminViewSet(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = PedidoSerializer
    queryset = Pedido.objects.all()

    @action(detail=True, methods=['patch'], url_path='status', url_name='status')
    def alterar_status(self, request, pk=None):
        try:
            pedido = self.get_object()

            novo_status = request.data.get('status')

            if novo_status not in Pedido.Status.values:
                return Response(
                    {'erro': 'Status inválido'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            if novo_status == Pedido.Status.APROVADO:
                if pedido.status == Pedido.Status.APROVADO:
                    return Response({'erro': 'Esse pedido já foi aprovado'}, status=status.HTTP_400_BAD_REQUEST)
                processar_baixa_estoque(pedido)

            pedido.status = novo_status
            pedido.save()

            return Response({'message': 'Status do pedido alterado com sucesso'}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({'erro': str(e)}, status=status.HTTP_400_BAD_REQUEST)
