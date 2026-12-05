from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from faker import Faker
from django.urls import reverse
from django.contrib.auth import get_user_model
from decimal import Decimal
from products.models import Produto
from inventory.models import Receita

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

class PedidoClienteViewTestCase(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser(
            email=email_admin,
            password=senha_admin
        )

        self.user = User.objects.create_user(
            email=email_user,
            password=senha_user
        )
        self.csrf_url = reverse("accounts:csrf_token")
        self.refresh_rul = reverse("accounts:refresh_token")

        self.receita = Receita.objects.create(
            nome='Receita Sushi Salmão'
        )

        self.produto = Produto.objects.create(
            nome='Sushi Salmão',
            receita=self.receita,
            preco=Decimal('25.00')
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

    def test_get_pedido_user_success(self):
        # vou testar o acesso do método get à View
        client = self.authenticate(login_user)

        response = client.get(reverse("orders:cliente-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_pedido_nao_logado(self):
        # vou tentar acessar a rota get sem estar logado

        response = self.client.get(reverse("orders:cliente-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_post_pedido_logado_success(self):
        # vou tentar acessar a rota post para criar um pedido
        client = self.authenticate(login_user)
        csrf_token = self.csrf_token_request()

        pedido = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.90',
            'itens': [
                {'produto': self.produto.id, 'quantidade': 2}
            ]
        }

        response = client.post(
            reverse("orders:cliente-pedido-list"),
            data=pedido,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_post_pedido_not_csrf_token_fail(self):
        # vou tentar acessar a rota post sem csrf token
        client = self.authenticate(login_user)

        pedido = {
            'endereco': 'Rua das Flores, 123',
            'frete': '23.90',
            'itens': [
                {'produto': self.produto.id, 'quantidade': 2}
            ]
        }

        response = client.post(
            reverse("orders:cliente-pedido-list"),
            data=pedido,
            format='json'
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_patch_pedido_fail(self):
        # para as views de pedido do cliente, apenas os métodos GET e POST são permitidos
        # então esse teste é para isso, acessar a rota patch
        client = self.authenticate(login_user)

        csrf_token = self.csrf_token_request()

        response = client.patch(
            reverse("orders:cliente-pedido-list"),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)