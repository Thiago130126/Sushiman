from rest_framework.test import APITestCase, APIClient
from faker import Faker
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status


# Lista de coisas a serem verificadas

# rota exclusiva para admins
# bloqueia sem csrf token
# garantir que funciona mesmo


fake_data = Faker()

email_admin = fake_data.free_email()
senha_admin = fake_data.password()

login_admin = {
    'email': email_admin,
    'password': senha_admin
}

email_user = fake_data.free_email()
senha_user = fake_data.password()

login_user = {
    'email': email_user,
    'password': senha_user
}

client_csrf = APIClient(enforce_csrf_checks=True)

User = get_user_model()

class LastSeenPatchViewsTestCase(APITestCase):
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
        self.refresh_url = reverse("accounts:refresh_token")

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

    def test_PATCH_update_last_seen_patch_note(self):
        # vou verficar se a view para atualizar a data em
        # last_ssen_patch está funcionando

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        data_antiga = self.admin.last_seen_patch

        response = client.patch(
            reverse("accounts:users-admin-update-last-patch"),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.admin.refresh_from_db()

        data_nova = self.admin.last_seen_patch

        self.assertNotEqual(data_antiga, data_nova)

    def test_update_last_seen_patch_usuarios_comuns(self):
        # vou verficar se a view para atualizar a data em
        # last_ssen_patch está bloquando o acesso à usuários comuns

        client = self.authenticate(login_user)
        csrf_token = self.csrf_token_request()

        response = client.patch(
            reverse("accounts:users-admin-update-last-patch"),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_update_last_seen_patch_sem_usuarios(self):
        # vou verficar se a view para atualizar a data em
        # last_ssen_patch está bloquando o acesso à usuários não logados

        csrf_token = self.csrf_token_request()

        response = client_csrf.patch(
            reverse("accounts:users-admin-update-last-patch"),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_update_last_seen_patch_sem_csfr(self):
        # vou verficar se a view para atualizar a data em
        # last_ssen_patch está bloquando o acesso à requisições sem o token csrf

        client = self.authenticate(login_admin)

        response = client.patch(
            reverse("accounts:users-admin-update-last-patch"),
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)