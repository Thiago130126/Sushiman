from django.test import TestCase
from ..serializers import ProdutoAdminSerializer, ProdutoCardapioSerializer
import faker
from ..models import Produto
from inventory.serializers import ReceitaSerializer
from inventory.models import Ingrediente

fake_data = faker.Faker()

class SerializerTestCase(TestCase):
    def setUp(self):
        self.arroz = Ingrediente.objects.create(
            nome='Arroz Japonê',
            unidade_medida='kg'
        )

        self.salmao = Ingrediente.objects.create(
            nome='Salmão',
            unidade_medida='kg'
        )

        receita_itens = {
            'nome': 'Sushi Salmão',
            'itens': [
                {'ingrediente': self.arroz.id, 'quantidade': '0.30'},
                {'ingrediente': self.salmao.id, 'quantidade': '0.45'}
            ]
        }

        serializer = ReceitaSerializer(data=receita_itens)

        serializer.is_valid()
        self.receita = serializer.save()

    def test_produto_admin_serializer(self):
        # testando a serialização de um objeto Produto

        data_produto = {
            'nome': 'Sushi Salmão',
            'receita': self.receita.id,
            'preco': '54.90'
        }
        serializer = ProdutoAdminSerializer(data=data_produto)

        serializer.is_valid()
        produto = serializer.save()

        self.assertIn('Sushi Salmão', produto.nome)

    def test_produto_cardapio_serializer(self):
        # ProdutoCardapioSerializer não passa dados para o banco de dados
        # ProdutoCardapioSerializer não vaza informações como receita
        # ProdutoCardapioSerializer passa as informações esperadas

        
        data_produto = {
            'nome': 'Sushi Salmão',
            'receita': self.receita.id,
            'preco': '54.90'
        }
        data_produto_fail = {
            'nome': 'Sushi Atum',
            'receita': self.receita.id,
            'preco': '55.90'
        }
        serializer = ProdutoAdminSerializer(data=data_produto)

        serializer.is_valid()
        produto_admin = serializer.save()

        produto = ProdutoCardapioSerializer(instance=produto_admin)
        self.assertIn('nome', produto.data)
        self.assertNotIn('receita', produto.data)

        serializer_fail = ProdutoCardapioSerializer(data=data_produto_fail)
        serializer_fail.is_valid()
        self.assertEqual(serializer_fail.validated_data, {})