from rest_framework.viewsets import ModelViewSet
from .serializers import PatchNoteSerializer
from .models import PatchNote
from accounts.authentication import CookieJWTAuthentication
from rest_framework.permissions import IsAdminUser
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework import status

# Create your views here.

class PatchNoteCRUDViewSet(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = PatchNoteSerializer
    queryset = PatchNote.objects.select_related('author')

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    @action(detail=True, methods=['post'], url_path='publicar', url_name='publicar', permission_classes=[IsAdminUser], authentication_classes=[CookieJWTAuthentication])
    def publicar(self, request, pk=None):
        try:
            nota = self.get_object()

            nota.publicar()
            nota.save(update_fields=["status", "published_at", "updated_at"])

            return Response({'message': 'Patch note publicado com sucesso', 'data': self.get_serializer(nota).data}, status=status.HTTP_200_OK)
        except ValueError as e:
            return Response({'erro': str(e)}, status=status.HTTP_400_BAD_REQUEST)

    @action(detail=False, methods=['get'], url_path='last-post', url_name='last-post')
    def last_patch_note(self, request, pk=None):
        # essa view vai retornar o último patch marcado como publicado

        user = request.user

        ultimo_patch_note = PatchNote.published.filter(
            published_at__gt=user.last_seen_patch
        ).order_by("-published_at").first()

        if ultimo_patch_note is None:
            return Response(status=status.HTTP_204_NO_CONTENT)

        serializer = self.get_serializer(ultimo_patch_note)

        return Response({'data': serializer.data}, status=status.HTTP_200_OK)

