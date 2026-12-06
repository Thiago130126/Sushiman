from rest_framework import serializers
from .models import Produto
from inventory.serializers import ReceitaSerializer

class ProdutoAdminSerializer(serializers.ModelSerializer):
    receita_detalhes = ReceitaSerializer(source='receita', read_only=True)

    class Meta:
        model = Produto
        fields = ['id', 'nome', 'receita', 'receita_detalhes', 'preco', 'foto', 'descricao', 'disponivel', 'created_at']
        read_only_fields = ['id', 'receita_detalhes', 'created_at']

class ProdutoCardapioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = ['id', 'nome', 'descricao', 'preco', 'foto', 'disponivel']
        read_only_fields = ['id', 'nome', 'descricao', 'preco', 'foto', 'disponivel']