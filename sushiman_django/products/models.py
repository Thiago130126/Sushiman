from django.db import models
from inventory.models import Receita
from django.core.validators import MinValueValidator
from decimal import Decimal

# Create your models here.

class Produto(models.Model):
    nome = models.CharField(max_length=200)
    receita = models.ForeignKey(
        Receita,
        related_name='receita_produto',
        on_delete=models.PROTECT,
        null=True,
        blank=True
    )

    preco = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    foto = models.ImageField(upload_to='produtos/', blank=True, null=True)
    descricao = models.CharField(max_length=300, blank=True, null=True)
    disponivel = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']
