from rest_framework.serializers import ModelSerializer, ReadOnlyField
from .models import PatchNote

class PatchNoteSerializer(ModelSerializer):
    author_email = ReadOnlyField(source='author.email')
    class Meta:
        model = PatchNote
        fields = ['id', 'title', 'body', 'published_at', 'show_modal', 'version', 'status', 'author_email', 'created_at']
        read_only_fields = ['id', 'status', 'created_at']
        extra_kwargs = {
            'title': {'error_messages': {'blank': 'Preencha o título'}}
        }