from rest_framework.test import APITestCase, APIClient
import faker
from django.urls import reverse
from rest_framework import status
from inventory.models import Ingrediente, Receita
from django.contrib.auth import get_user_model

fake_data = faker.Faker()
client_csrf = APIClient(enforce_csrf_checks=True)

email_admin = fake_data.free_email()
password_admin = fake_data.password()

email_user = fake_data.free_email()
password_user = fake_data.password()

login_admin = {
    'email': email_admin,
    'password': password_admin
}

login_user = {
    'email': email_user,
    'password': password_user
}

User = get_user_model()

class AdminProdutoViewTestCase(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser(
            email=email_admin,
            password=password_admin
        )

        self.user = User.objects.create_user(
            email=email_user,
            password=password_user
        )

        self.csrf_url = reverse("accounts:csrf_token")
        self.refresh_url = reverse("accounts:refresh_token")

        self.arroz = Ingrediente.objects.create(
            nome='Arroz Japonês',
            unidade_medida='kg'
        )

        self.atum = Ingrediente.objects.create(
            nome='Atum',
            unidade_medida='kg'
        )

        self.receita = Receita.objects.create(nome='Sushi Atum')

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

    def test_produtoAdmin_get_deslogado(self):
        # vou testar a regra de apenas usuários autenticados

        response = self.client.get(reverse("products:admin-produtos-list"))
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_produtoAdmin_get_user_not_admin(self):
        # testar se usuários não admin tem o acesso ao recurso negado

        client = self.authenticate(login_user)
        csrf_token = self.csrf_token_request()

        client.post(
            reverse("accounts:login_user"),
            data=login_user,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        response = client.get(reverse("products:admin-produtos-list"))
        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_produtoAdmin_get_admin(self):
        # testar se usuários admin tem o acesso ao recurso

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        client.post(
            reverse("accounts:login_user"),
            data=login_admin,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        response = client.get(reverse("products:admin-produtos-list"))
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_produtoAdmin_post_success(self):
        # testar a criação de um produto pela view

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        produto = {
            'nome': 'Sushi Salmão',
            'receita': self.receita.id,
            'preco': '55.60'
        }

        client.post(
            reverse("accounts:login_user"),
            data=login_admin,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        response = client.post(
            reverse("products:admin-produtos-list"),
            data=produto,
            format='json',
            HTTP_X_CSRFTOKEN = csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)