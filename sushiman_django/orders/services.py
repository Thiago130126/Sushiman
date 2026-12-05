from collections import defaultdict
from decimal import Decimal
from django.db import transaction
from inventory.models import EntradaEstoque
from .models import ConsumoPedido
from django.db.models import Sum

# Esse código é bem complicado, então deixei bem documentado com comentários
# espero ter ajudado

def processar_baixa_estoque(pedido):
    caderneta_ingredientes = calcular_insumos(pedido)
    with transaction.atomic():
        dar_baixa(pedido, caderneta_ingredientes)

def calcular_insumos(pedido):
    # dicionário que guarda {ingrediente: quantidade_total}
    # em um dicionário normal do python se a chave não existisse ainda daria erro
    # com esse dicionário, a chave pode não existir mas já começa inicializado com o valor Decimal(0)
    insumos_necessarios = defaultdict(Decimal)

    # percorre cada produto comprado no pedido
    for item in pedido.itens_pedido.select_related('produto__receita'):
        receita = item.produto.receita
        if not receita:
            continue # se for um item sem receita como uma lata de refrigerante, pula o for secundário

        # percorre a ficha do item (seus ingredientes)
        for item_receita in receita.itens.select_related('ingrediente'):
            # multiplica o gasto unitario pela quantidade que o cliente comprou
            # Ex: 50g de salmão * 2 combos = 100g de salmão
            gasto_total = item_receita.quantidade * item.quantidade

            # soma total acumulado do item
            insumos_necessarios[item_receita.ingrediente] += gasto_total

    return insumos_necessarios

def dar_baixa(pedido, dicionario_insumos):
    for ingrediente, quantidade_necessaria in dicionario_insumos.items():
        lotes = EntradaEstoque.objects.filter(ingrediente=ingrediente).order_by('created_at')

        for lote in lotes:
            consumido = lote.consumo_entrada_estoque.aggregate(total=Sum('quantidade'))['total'] or Decimal('0.000')
            disponivel = lote.quantidade - consumido
            if disponivel > 0:
                a_consumir = min(quantidade_necessaria, disponivel)
                ConsumoPedido.objects.create(pedido=pedido, entrada_estoque=lote, quantidade=a_consumir)
                quantidade_necessaria -= a_consumir
                if quantidade_necessaria == 0:
                    break

        if quantidade_necessaria > 0:
            raise ValueError(f'Falta matéria prima desse ingrediente: {ingrediente.nome}')