from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from faker import Faker
from django.urls import reverse
from django.contrib.auth import get_user_model
from inventory.models import Receita, ReceitaIngrediente, Ingrediente, EntradaEstoque
from products.models import Produto
from decimal import Decimal
from ...models import Pedido
from termcolor import cprint

fake_data = Faker()
email_admin = fake_data.free_email()
senha_admin = fake_data.password()

email_user = fake_data.free_email()
senha_user = fake_data.password()

login_admin = {
    'email': email_admin,
    'password': senha_admin
}

login_user = {
    'email': email_user,
    'password': senha_user
}

client_csrf = APIClient(enforce_csrf_checks=True)

User = get_user_model()

class PedidoAdminViewTestCase(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser(
            email=email_admin,
            password=senha_admin,
            first_name=fake_data.first_name_female()
        )

        self.user = User.objects.create_user(
            email=email_user,
            password=senha_user
        )
        self.csrf_url = reverse("accounts:csrf_token")
        self.refresh_rul = reverse("accounts:refresh_token")

        self.salmao = Ingrediente.objects.create(
            nome='Salmão',
            unidade_medida='kg'
        )

        self.arroz = Ingrediente.objects.create(
            nome='Arroz',
            unidade_medida='kg'
        )

        self.receita_arroz = Receita.objects.create(
            nome='Receita Arroz'
        )

        self.receita_ingrediente_arroz = ReceitaIngrediente.objects.create(
            receita=self.receita_arroz,
            ingrediente=self.arroz,
            quantidade=Decimal('0.75')
        )

        self.receita = Receita.objects.create(
            nome='Receita Sushi Salmão'
        )

        self.receita_ingrediente = ReceitaIngrediente.objects.create(
            receita=self.receita,
            ingrediente=self.salmao,
            quantidade=Decimal('0.100')
        )

        self.produto = Produto.objects.create(
            nome='Sushi Salmão',
            receita=self.receita,
            preco=Decimal('25.00')
        )

        self.produto2 = Produto.objects.create(
            nome='Sushi Arroz',
            receita=self.receita_arroz,
            preco=Decimal('15.50')
        )

        self.entrada_arroz = EntradaEstoque.objects.create(
            ingrediente=self.arroz,
            quantidade=Decimal('2.65'),
            preco=Decimal('4.60'),
            validade='2027-07-09'
        )


    def csrf_token_request(self):
        # método auxiliar para pegar o csrf token
        #
        csrf_request = client_csrf.get(self.csrf_url)
        csrf_token = csrf_request.data['csrf_token']

        return csrf_token

    def authenticate(self, data):
        # método utilitário para autenticar o usuário

        csrf_token = self.csrf_token_request()

        client_csrf.post(
            reverse("accounts:login_user"),
            data=data,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        return client_csrf

    def test_pedido_admin_get_success(self):
        # acessando a view do admin logado como admin

        client = self.authenticate(login_admin)

        response = client.get(reverse("orders:admin-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_pedido_user_get_fail(self):
        # tentando acessar a view do admin estando logado como usuario normal

        client = self.authenticate(login_user)

        response = client.get(reverse("orders:admin-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_pedido_not_logado_get_fail(self):
        # tentando acessar a view do admin sem estar logado

        response = self.client.get(reverse("orders:admin-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_post_success(self):
        # vou tentar crirar um pedido em post

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        pedido = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.90',
            'itens': [
                {'produto': self.produto.id, 'quantidade': 2}
            ]
        }

        response = client.post(
            reverse("orders:admin-pedido-list"),
            data=pedido,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        data = response.data

        #cprint(data, "cyan")

        self.assertIn("id", data)
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_falha_falta_estoque(self):
        # não vou adicionar adicionar EntradasEstoque e tentarei aprovar o pedido

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        pedido = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.90',
            'itens': [
                {'produto': self.produto.id, 'quantidade': 2}
            ]
        }

        response = client.post(
            reverse("orders:admin-pedido-list"),
            data=pedido,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        pedido_criado = response.data

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        action_status = client.patch(
            reverse("orders:admin-pedido-status", kwargs={'pk': pedido_criado['id']}),
            data={'status': 'aprovado'},
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(action_status.status_code, status.HTTP_400_BAD_REQUEST)

    def test_alterar_status_success(self):
        # só para deixar os testes redondos e garantir
        # que o código funciona com entradas registradas

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        pedido = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.90',
            'itens': [
                {'produto': self.produto2.id, 'quantidade': 2}
            ]
        }

        response = client.post(
            reverse("orders:admin-pedido-list"),
            data=pedido,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        pedido_criado = response.data

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

        action_status = client.patch(
            reverse("orders:admin-pedido-status", kwargs={'pk': pedido_criado['id']}),
            data={'status': 'aprovado'},
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(action_status.status_code, status.HTTP_200_OK)


