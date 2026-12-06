from django.test import TestCase
import faker
from ..serializers import PedidoSerializer, ConsumoPedidoSerializer
from decimal import Decimal
from inventory.models import EntradaEstoque, Ingrediente, Receita
from ..models import Pedido, ConsumoPedido
from products.models import Produto
from django.contrib.auth import get_user_model
from rest_framework.test import APIRequestFactory

User = get_user_model()

fake_data = faker.Faker()

class OrdersSerializersTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            email=fake_data.free_email(),
            password=fake_data.password()
        )

        self.salmao = Ingrediente.objects.create(
            nome='Salmão',
            unidade_medida='kg'
        )

        self.entrada = EntradaEstoque.objects.create(
            ingrediente=self.salmao,
            quantidade=Decimal('1.000'),
            preco=Decimal('80.00')
        )

        self.pedido = Pedido.objects.create(
            cliente=self.user,
            endereco='Rua A, 100',
            frete=Decimal('10.00'),
            valor_total=Decimal('50.00')
        )

        self.consumo = ConsumoPedido.objects.create(
            pedido=self.pedido,
            entrada_estoque=self.entrada,
            quantidade=Decimal('0.200')
        )

        self.receita = Receita.objects.create(
            nome='Receita Sushi Salmão'
        )

        self.produto = Produto.objects.create(
            nome='Sushi Salmão',
            receita=self.receita,
            preco=Decimal('25.00')
        )

    def test_get_consumo_pedido_serializer(self):
        # Teste para verificar a leitura dos dados pelo serializer
        
        serializer = ConsumoPedidoSerializer(instance=self.consumo)

        self.assertIn('ingrediente_nome', serializer.data)
        self.assertEqual(serializer.data['ingrediente_nome'], 'Salmão')
        self.assertEqual(serializer.data['quantidade'], '0.200')

    def test_create_pedido_success(self):
        # teste para verificar se o serializer Pedido funciona

        factory = APIRequestFactory()
        request = factory.post('/api/pedidos/')
        request.user = self.user

        pedido_a_registrar = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.40',
            'itens': [
                {'produto': self.produto.id, 'quantidade': 2}
            ]
        }

        serializer = PedidoSerializer(data=pedido_a_registrar, context={'request': request})
        self.assertTrue(serializer.is_valid(), serializer.errors)

        pedido = serializer.save()

        self.assertEqual(pedido.cliente, self.user)
        self.assertEqual(pedido.status, Pedido.Status.PENDENTE)
        self.assertEqual(pedido.valor_total , Decimal('73.40'))
        self.assertEqual(pedido.itens_pedido.count(), 1)

