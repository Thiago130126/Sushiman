from django.test import TestCase
from faker import Faker
from ..serializers import PatchNoteSerializer
from ..models import PatchNote
from django.contrib.auth import get_user_model

User = get_user_model()

fake_data = Faker()

email = fake_data.free_email()
senha = fake_data.password()

email_fake = fake_data.free_email()
senha_fake = fake_data.password()

class PatchNoteSerializerTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_superuser(
            email=email,
            password=senha
        )

        self.user2 = User.objects.create_superuser(
            email=email_fake,
            password=senha_fake
        )

        self.patch1 = PatchNote.objects.create(
            title='Versão1',
            body='Teste do serializer',
            published_at='2026-01-07',
            show_modal=True,
            version='1.1.0',
            status=PatchNote.Status.PUBLISHED,
            author=self.user
        )

    def test_get_patch_success(self):
        # vou tentar acessar o conteúdo de patch1 pelo serializer

        nota = PatchNoteSerializer(instance=self.patch1)

        self.assertIn('title', nota.data)
        self.assertIn('Versão1', nota.data['title'])
        self.assertIn('1.1.0', nota.data['version'])

    def test_create_patch_success(self):
        # tenho que ver se consigo escrever uma patch note pelo serializer

        patch_note = {
            'title':'Teste2',
            'show_modal':'True',
            'version':'1.2.0',
        }

        serializer = PatchNoteSerializer(
            data=patch_note,
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)

        patch = serializer.save(author=self.user)

        self.assertEqual(patch.version, patch_note['version'])

        # to referenciando a instância retornada pelo método save
        nota = PatchNoteSerializer(instance=patch)

        self.assertIn('author_email', nota.data)
        self.assertEqual(nota.data['author_email'], self.user.email)

    def test_create_patch_passando_dados_read_only(self):
        # vou testar a criação de um patch note mandando campos read only

        patch_note = {
            'title':'Teste2',
            'show_modal':'True',
            'version':'1.3.0',
            'author': self.user2,
            'status': PatchNote.Status.PUBLISHED
        }

        serializer = PatchNoteSerializer(
            data=patch_note,
        )

        self.assertTrue(serializer.is_valid(), serializer.errors)

        patch = serializer.save(author=self.user)
        nota = PatchNoteSerializer(instance=patch)

        self.assertIn('version', nota.data)
        self.assertNotEqual(patch_note['status'], nota.data['status'])
        self.assertEqual(nota.data['status'], PatchNote.Status.DRAFT)
        self.assertEqual(nota.data['author_email'], self.user.email)

