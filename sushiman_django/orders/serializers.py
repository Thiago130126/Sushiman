from .models import Pedido, ItemPedido, ConsumoPedido
from rest_framework import serializers
from django.db import transaction
from decimal import Decimal

class ConsumoPedidoSerializer(serializers.ModelSerializer):
    ingrediente_nome = serializers.CharField(
        source='entrada_estoque.ingrediente.nome',
        read_only=True
    )
    class Meta:
        model = ConsumoPedido
        fields = ['id', 'pedido', 'entrada_estoque', 'ingrediente_nome', 'quantidade', 'created_at']
        read_only_fields = ['id', 'pedido', 'entrada_estoque', 'ingrediente_nome', 'quantidade', 'created_at']

class ItemPedidoSerializer(serializers.ModelSerializer):
    produto_nome = serializers.ReadOnlyField(
        source='produto.nome'
    )

    class Meta:
        model = ItemPedido
        fields = ['id', 'produto', 'produto_nome', 'pedido', 'quantidade', 'preco_unitario', 'created_at']
        read_only_fields = ['id', 'pedido', 'preco_unitario', 'created_at']

class PedidoSerializer(serializers.ModelSerializer):
    itens = ItemPedidoSerializer(
        many=True,
        source='itens_pedido'
    )

    cliente_nome = serializers.ReadOnlyField(
        source='cliente.first_name'
    )

    cliente_email = serializers.ReadOnlyField(
        source='cliente.email'
    )

    class Meta:
        model = Pedido
        fields = ['id', 'cliente', 'cliente_nome', 'cliente_email', 'endereco', 'frete', 'valor_total', 'status', 'created_at', 'itens']
        read_only_fields = ['id', 'cliente', 'created_at', 'status', 'valor_total']

    def create(self, validated_data):
        itens_data = validated_data.pop('itens_pedido')
        cliente = self.context['request'].user

        with transaction.atomic():
            subtotal = sum(item_data['produto'].preco * item_data['quantidade'] for item_data in itens_data)
            frete = validated_data.get('frete', Decimal('0.00'))
            valor_total = subtotal + frete

            pedido = Pedido.objects.create(cliente=cliente, valor_total=valor_total, **validated_data)

            for item_data in itens_data:
                ItemPedido.objects.create(pedido=pedido, produto=item_data['produto'], quantidade=item_data['quantidade'], preco_unitario=item_data['produto'].preco)

        return pedido

    def validate_itens(self, value):
        if not value:
            return serializers.ValidationError("O pedido precisa de pelo menos um item")

        produtos = [item['produto'] for item in value]
        if len(produtos) != len(set(produtos)):
            return serializers.ValidationError("Não envie o mesmo produto repetido na lista de itens")

        return value
