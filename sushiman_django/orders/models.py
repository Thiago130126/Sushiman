from django.db import models
from django.conf import settings
from decimal import Decimal
from django.core.validators import MinValueValidator
from products.models import Produto
from inventory.models import EntradaEstoque

# Create your models here.

class Pedido(models.Model):
    class Status(models.TextChoices):
        PENDENTE = 'pendente'
        APROVADO = 'aprovado'
        CANCELADO = 'cancelado'

    cliente = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        related_name='pedido_usuario',
        on_delete=models.PROTECT
    )
    endereco = models.CharField(max_length=600)
    frete = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0.00"))])
    valor_total = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal("0.01"))])
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDENTE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)


class ItemPedido(models.Model):
    produto = models.ForeignKey(
        Produto,
        related_name='produto_pedido',
        on_delete=models.PROTECT,
    )
    pedido = models.ForeignKey(
        Pedido,
        related_name='itens_pedido',
        on_delete=models.CASCADE
    )
    quantidade = models.PositiveIntegerField(validators=[MinValueValidator(1)])
    preco_unitario = models.DecimalField(max_digits=10, decimal_places=2, validators=[MinValueValidator(Decimal('0.01'))])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=['pedido', 'produto'],
                name='unique_pedido_por_produto'
            )
        ]

class ConsumoPedido(models.Model):
    pedido = models.ForeignKey(
        Pedido,
        related_name='consumo_pedido',
        on_delete=models.PROTECT
    )
    entrada_estoque = models.ForeignKey(
        EntradaEstoque,
        related_name='consumo_entrada_estoque',
        on_delete=models.PROTECT
    )

    quantidade = models.DecimalField(max_digits=10, decimal_places=3, validators=[MinValueValidator(Decimal('0.001'))])
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)