from rest_framework.test import APITestCase, APIClient
from faker import Faker
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from ..models import PatchNote


"""
    Os 3 testes que estão criados já nesse arquivo são de permissão;
    Preciso também testar Validação csrf acessando Post sem passar o csrf token;  -  check
    Preciso testar a criação, fazendo um teste com dádos válidos confirmando o status DRAFT e que author será o admin logado; - check
    continuando o teste de criação, preciso verificar a resposta da API se eu passar dados inválidos; - check
    Preciso testar o método publicar;
"""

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

class PatchNotesViewsTestCase(APITestCase):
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

    def test_get_patch_notes_success(self):
        # apenas verificando se o admin consegue acessar com sucesso o patch_note

        client = self.authenticate(login_admin)

        response = client.get(
            reverse('patch_notes:admin-patch-list')
        )

        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_get_patch_notes_not_admin(self):
        # garantindo que apenas admins acessem os patch notes

        client = self.authenticate(login_user)

        response = client.get(
            reverse('patch_notes:admin-patch-list')
        )

        self.assertEqual(response.status_code, status.HTTP_403_FORBIDDEN)

    def test_get_patch_notes_not_logado(self):
        # vendo se usuários anônimos também são barrados

        response = self.client.get(reverse("patch_notes:admin-patch-list"))

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_post_patch_notes_success(self):
        # criando uma patch note com success

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'1.2.1',
            'show_modal':'True',
        }

        response = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_post_patch_notes_sem_csrf(self):
        # criando uma patch note mas sem enviar o csrf token

        client = self.authenticate(login_admin)

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'1.2.1',
            'show_modal':'True',
        }

        response = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_validacao_patch_note_post(self):
        # vou criar um patch note pela view, e validar as informações salvas no banco
        # e também vou validar as informações retornadas pela view

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'1.2.1',
            'show_modal':'True',
            'author': self.user.id,
            'status': PatchNote.Status.PUBLISHED
        }

        response = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertIn('id', response.data)
        self.assertIn('version', response.data)

        patch = PatchNote.objects.get(id=response.data['id'])

        self.assertEqual(response.data['id'], patch.id)
        self.assertEqual(response.data['version'], patch.version)
        self.assertEqual(patch.author, self.admin)
        self.assertEqual(response.data['author_email'], self.admin.email)
        self.assertNotEqual(response.data['author_email'], self.user.email)
        self.assertEqual(patch.status, PatchNote.Status.DRAFT)

    def test_resposta_api_dados_invalidos_ao_criar_patch_note(self):
        # vou verificar a resposta da api ao tentar criar um patch note passando informações
        # inválidas

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'01.2.1',
            'show_modal':'True',
        }

        response = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)

    def test_metodo_publicar(self):
        # vou testar o método publicar

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'1.2.1',
            'show_modal':'True',
        }

        response = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(response.data['status'], PatchNote.Status.DRAFT)

        publicar = client.post(
            reverse("patch_notes:admin-patch-publicar", kwargs={'pk': response.data['id']}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(publicar.status_code, status.HTTP_200_OK)

        patch = PatchNote.objects.get(id=response.data['id'])

        self.assertEqual(patch.status, PatchNote.Status.PUBLISHED)

        response2 = client.post(
            reverse("patch_notes:admin-patch-publicar", kwargs={'pk': response.data['id']}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(response2.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertNotEqual(patch.published_at, None)

    def test_last_patch_note_success(self):
        # 16/12/2026
        # bom, esse teste é para a view test_last_patch_note
        # preciso verificar se ela funciona
        # preciso checar as permissões
        # e preciso checar o resultado se não houver nenhum patch note

        client = self.authenticate(login_admin)
        csrf_token = self.csrf_token_request()

        payload = {
            'title': 'Teste Post',
            'body': 'Criar um patch note pela view',
            'version':'1.2.1',
            'show_modal':'True',
        }

        response_patch = client.post(
            reverse("patch_notes:admin-patch-list"),
            data=payload,
            format='json',
            HTTP_X_CSRFTOKEN=csrf_token
        )

        publicar = client.post(
            reverse("patch_notes:admin-patch-publicar", kwargs={'pk': response_patch.data['id']}),
            HTTP_X_CSRFTOKEN=csrf_token
        )

        self.assertEqual(publicar.status_code, status.HTTP_200_OK)

        self.assertEqual(response_patch.status_code, status.HTTP_201_CREATED)

        latest_patch_note = client.get(
            reverse("patch_notes:admin-patch-last-post")
        )

        self.assertEqual(latest_patch_note.status_code, status.HTTP_200_OK)

        # funcionou, a view retornou o patch note

    def test_last_patch_note_status_204(self):
        # 16/12/2026
        # agora estou verificando se a view vai retornar 204 caso não haja patch note

        client = self.authenticate(login_admin)


        latest_patch_note = client.get(
            reverse("patch_notes:admin-patch-last-post")
        )

        self.assertEqual(latest_patch_note.status_code, status.HTTP_204_NO_CONTENT)

    def test_last_patch_note_usuario_comum(self):
        # 16/12/2026 ainda
        # vou verificar se a view impede acesso à usuários que não sejam admins

        client = self.authenticate(login_user)

        latest_patch_note = client.get(
            reverse("patch_notes:admin-patch-last-post")
        )

        self.assertEqual(latest_patch_note.status_code, status.HTTP_403_FORBIDDEN)

    def test_last_patch_note_usuario_anonimo(self):
        # 16/12/2026 ainda
        # vou verificar se a view impede acesso à usuários que não sejam admins
        # dessa vez é mais específico para usuários que não estão logados

        latest_patch_note = self.client.get(
            reverse("patch_notes:admin-patch-last-post")
        )

        self.assertEqual(latest_patch_note.status_code, status.HTTP_401_UNAUTHORIZED)