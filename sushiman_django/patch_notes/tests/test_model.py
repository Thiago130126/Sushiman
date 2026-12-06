from django.test import TestCase
from ..models import PatchNote
from faker import Faker
from django.contrib.auth import get_user_model
from django.core.exceptions import ValidationError
from django.db import IntegrityError, transaction
from django.utils import timezone

fake_data = Faker()
email = fake_data.free_email()
senha = fake_data.password()

User = get_user_model()

class ModelPatchNoteTestCase(TestCase):
    def setUp(self):
        self.user = User.objects.create_superuser(
            email=email,
            password=senha
        )

    def test_patch_note_success(self):
        # primeiro teste de cadastro de uma patch note e sem data de publicação

        patch_note = PatchNote.objects.create(
            title='Primeiro Teste',
            version='0.1.0',
            author=self.user
        )

        patch_note.publicar()

        self.assertEqual(patch_note.status, PatchNote.Status.PUBLISHED)
        self.assertIsNotNone(patch_note.published_at)

    def test_patch_note_version_fail(self):
        # dessa vez quero testar o cadastro de uma patch note com uma versão inválida

        nota = PatchNote.objects.create(
            title='Segundo teste',
            version='a.1.2',
            author=self.user
        )

        with self.assertRaises(ValidationError) as cm:
            nota.full_clean()

        self.assertIn('version', cm.exception.message_dict)

    def test_patch_note_version_fail_changed(self):
        # dessa vez quero testar a versão inválida de outro jeito

        nota = PatchNote(
            title='Segundo teste',
            version='a.1.2',
            author=self.user
        )

        with self.assertRaises(ValidationError) as cm:
            nota.full_clean()
            
        self.assertIn('version', cm.exception.message_dict)

    def test_unique_version_fail(self):
        # testar a unicidade do campo version

        with self.assertRaises(IntegrityError):

            patch_note = PatchNote.objects.create(
                title='Primeiro Teste',
                version='0.1.0',
                author=self.user
            )

            nota = PatchNote.objects.create(
                title='Segundo Teste',
                version='0.1.0',
                author=self.user
            )

    def test_agendamento_publicacao(self):
        # vou salvar um patch note com uma data de publicação e salvar

        data_patch = timezone.now() + timezone.timedelta(days=7)

        patch_note = PatchNote.objects.create(
            title='Primeiro Teste',
            version='0.1.0',
            author=self.user,
            published_at=data_patch
        )

        patch_note.publicar()
        patch_note.save()
        patch_note.refresh_from_db()

        self.assertEqual(patch_note.status, PatchNote.Status.PUBLISHED)
        self.assertEqual(patch_note.published_at, data_patch)

    def test_nada_spoirlers(self):
        # vou verificar se o PatchNote.published.all() vai exibir apenas os patch_notes do passado
        # isso vai evitar que o SushiMan recebe spoirlers

        patch_note_futuro = PatchNote.objects.create(
            title='Teste Futuro',
            version='0.1.0',
            author=self.user,
            published_at=timezone.now() + timezone.timedelta(days=12)
        )
        patch_note_passado = PatchNote.objects.create(
            title='Teste Passado',
            version='0.1.1',
            author=self.user,
            published_at=timezone.now() - timezone.timedelta(days=3)
        )

        for patch in [patch_note_passado, patch_note_futuro]:
            patch.publicar()
            patch.save()

        patchs = PatchNote.published.all()

        self.assertIn('Teste Passado', patchs.values_list('title', flat=True))
        self.assertNotIn('Teste Futuro', patchs.values_list('title', flat=True))
