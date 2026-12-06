from django.db import models
from django.utils import timezone
from django.core.validators import RegexValidator
from django.conf import settings
from django.db.models import F

# Create your models here.

class PublishedManager(models.Manager):
    def get_queryset(self):
        return(
            super().get_queryset().filter(
                status=PatchNote.Status.PUBLISHED,
                published_at__lte=timezone.now(),
            )
        )

version_validator = RegexValidator(
    regex=r"^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)\Z",
    message="Digite um número de versão válido",
    code="invalid_version"
)

class PatchNote(models.Model):
    class Status(models.TextChoices):
        DRAFT = 'DF', 'Draft'
        PUBLISHED = 'PB', 'Published'

    title = models.CharField(max_length=200)
    body = models.TextField(blank=True)
    published_at = models.DateTimeField(blank=True, null=True)
    show_modal = models.BooleanField(default=False)
    version = models.CharField(unique=True, max_length=10, validators=[version_validator])
    status = models.CharField(
        max_length=2,
        choices=Status.choices,
        default=Status.DRAFT
    )

    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name='patch_notes'
    )

    objects = models.Manager()
    published = PublishedManager()
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = [F("published_at").desc(nulls_last=True), "-created_at"]

    def __str__(self):
        return f"{self.title}, versão: {self.version}"

    def publicar(self):
        if self.status == self.Status.PUBLISHED:
            raise ValueError('Nota já publicada')
        self.status = self.Status.PUBLISHED

        if not self.published_at:
            self.published_at = timezone.now()

