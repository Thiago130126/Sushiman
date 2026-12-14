from rest_framework.test import APITestCase, APIClient
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from faker import Faker

"""

10/12/2026

Criei um ModelViewSet para poder exibir no painel administrativo do site uma tabela com os usuários e suas informações
UsersAdminViewSet

Ela tem os métodos adicionais:
change_a_staff
change_super_user
change_is_active

A ideia deles é bem simples, poder desativar a conta de um usuário e alterar outro usuário para is_staff ou super usuário
Já configurei as rotas, mas ainda faltam os testes

Muito legal ver que eu anotei a data de quando eu fiz os outros testes, vou seguir com isso.

"""


fake_data = Faker()

email_admin = fake_data.free_email()
senha_admin = fake_data.password()

login_admin = {
    'email': email_admin,
    'password': senha_admin
}

email_admin2 = fake_data.free_email()
senha_admin2 = fake_data.password()

login_admin2 = {
    'email': email_admin2,
    'password': senha_admin2
}

email_user = fake_data.free_email()
senha_user = fake_data.password()

login_user = {
    'email': email_user,
    'password': senha_user
}

email_staff = fake_data.free_email()
senha_staff = fake_data.password()

login_staff = {
    'email': email_staff,
    'password': senha_staff
}

User = get_user_model()

client_csrf = APIClient(enforce_csrf_checks=True)

class UserAdminViewSetTestCase(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_superuser(
            email=email_admin,
            password=senha_admin
        )

        self.admin2 = User.objects.create_superuser(
            email=email_admin2,
            password=senha_admin2
        )

        self.user = User.objects.create_user(
            email=email_user,
            password=senha_user
        )

        self.staff = User.objects.create_user(
            email=email_staff,
            password=senha_staff,
            is_staff=True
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

    def test_get_success(self):
        # vou tentar acessar a lista de usuários estando logado como admin

        client = self.authenticate(login_admin)

        response = client.get(reverse("accounts:users-admin-list"))

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_sem_login_fail(self):
        # vou tentar acessar a lista de usuários sem estar logado

        response = self.client.get(reverse("accounts:users-admin-list"))

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_get_user_normal_fail(self):
        # vou tentar acessar a lista de usuário sem estar logado como admin

        client = self.authenticate(login_user)

        response = client.get(reverse("accounts:users-admin-list"))

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_promover_a_staff_success(self):
        # Teste de um super usuário alterando o valor do campo is_staff para True

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_staff, False)

        response = client.patch(
            reverse("accounts:users-admin-change-staff", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.user.refresh_from_db()

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(self.user.is_staff, True)

    def test_promover_a_staff_sendo_is_staff_fail(self):
        # vou tentar promover um usuário a staff, usando um usuário somente staff para isso
        # a resposta esperada para isso é uma falha

        self.assertEqual(self.staff.is_staff, True)

        client = self.authenticate(login_staff)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_staff, False)

        response = client.patch(
            reverse("accounts:users-admin-change-staff", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.user.is_staff, False)

    def test_promover_a_super_user_success(self):
        # vou testar a funcionalidade de promover a super user

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_superuser, False)

        response = client.patch(
            reverse("accounts:users-admin-change-superuser", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.user.refresh_from_db()

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(self.user.is_superuser, True)

    def test_promover_a_super_user_sendo_staff_fail(self):
        # vou testar a funcionalidade de promover a super user
        # vou fazer a mesma coisa do teste anterior, porém, usando um staff

        client = self.authenticate(login_staff)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_superuser, False)

        response = client.patch(
            reverse("accounts:users-admin-change-superuser", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

        self.user.refresh_from_db()

        self.assertEqual(self.user.is_superuser, False)

    def test_change_is_active_success_superuser(self):
        # vou testar a view que altera o valor de is_active como admin
        # isso serve para desativar e ativar a conta de usuários, famoso banir

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_active, True)

        response = client.patch(
            reverse("accounts:users-admin-change-is-active", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.user.refresh_from_db()

        self.assertEqual(self.user.is_active, False)

    def test_change_is_active_success_staff(self):
        # vou testar a view que altera o valor de is_active como staff
        # isso serve para desativar e ativar a conta de usuários, famoso banir
        # eu até já tinha esquecido, que staff também, pode banir usuários

        client = self.authenticate(login_staff)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.user.is_active, True)

        response = client.patch(
            reverse("accounts:users-admin-change-is-active", kwargs={'pk': self.user.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

        self.user.refresh_from_db()

        self.assertEqual(self.user.is_active, False)

    def test_superuser_rebaixar_superuser_success(self):
        # vou testar a view que altera o valor de is_superuser
        # tirando essa permissão de um superuser

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.admin2.is_superuser, True)

        response = client.patch(
            reverse("accounts:users-admin-change-superuser", kwargs={'pk': self.admin2.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.admin2.refresh_from_db()

        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(self.admin2.is_superuser, False)

    def test_staff_banir_superuser_fail(self):
        # vou testar a view que altera o valor de is_active garantindo que um staff não vá banir um superusuario

        client = self.authenticate(login_staff)
        csrf_token = self.csrf_token_request()

        self.assertEqual(self.admin2.is_active, True)

        response = client.patch(
            reverse("accounts:users-admin-change-is-active", kwargs={'pk': self.admin2.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.admin2.refresh_from_db()

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)
        self.assertEqual(self.admin2.is_active, True)

    def test_banir_a_propria_conta(self):
        # garantir que um Admin não vá banir a própria conta

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        response = client.patch(
            reverse("accounts:users-admin-change-is-active", kwargs={'pk': self.admin.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_superUser_rebaixar_a_si_mesmo(self):
        # isso é para garantir que um superusuário não vá rebaixar a si mesmo

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        response = client.patch(
            reverse("accounts:users-admin-change-superuser", kwargs={'pk': self.admin.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_admin_deletar_contas_fail(self):
        # um usuário admin não deve poder deletar contas de outros usuários

        client = self.authenticate(login_staff)
        csrf_token = self.csrf_token_request()

        response = client.delete(
            reverse("accounts:users-admin-detail", kwargs={'pk': self.admin.id}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)