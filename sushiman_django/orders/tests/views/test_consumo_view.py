from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from faker import Faker
from django.urls import reverse
from django.contrib.auth import get_user_model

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

class ConsumoViewTestCase(APITestCase):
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

    def test_get_consumo_success(self):
        # teste para acessar o ConsumoPedido sendo admin
        client = self.authenticate(login_admin)

        response = client.get(reverse("orders:consumo-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_consumo_pedido_user_not_admin_fail(self):
        # teste de acessar as rotas de ConsumoPedido sem ser admin
        client = self.authenticate(login_user)

        response = client.get(reverse("orders:consumo-pedido-list"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_post_consumo_pedido_fail(self):
        # teste tentando usar post na View do ConsumoPedido
        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        response = client.post(reverse("orders:consumo-pedido-list"), HTTP_X_CSRFTOKEN=csrf_token)

        self.assertEqual(response.status_code, status.HTTP_405_METHOD_NOT_ALLOWED)
