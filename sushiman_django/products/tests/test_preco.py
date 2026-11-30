from django.test import SimpleTestCase

from products.serializer import ProdutoAdminSerializer


class ProdutoPrecoValidationTestCase(SimpleTestCase):
    def test_recusa_preco_negativo(self):
        serializer = ProdutoAdminSerializer(data={
            'nome': 'Sushi Salmão',
            'preco': '-10.00',
        })

        self.assertFalse(serializer.is_valid())
        self.assertIn('preco', serializer.errors)
        self.assertEqual(
            str(serializer.errors['preco'][0]),
            'O preço deve ser maior que zero.',
        )

    def test_aceita_preco_positivo(self):
        serializer = ProdutoAdminSerializer(data={
            'nome': 'Sushi Salmão',
            'preco': '54.90',
        })

        self.assertTrue(serializer.is_valid(), serializer.errors)
