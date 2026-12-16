from django.shortcuts import get_object_or_404
import logging
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from rest_framework.response import Response
from rest_framework import status
from decouple import config
from rest_framework_simplejwt.exceptions import TokenError
from django.middleware.csrf import get_token
from django.contrib.auth import get_user_model
from rest_framework.routers import DefaultRouter
from rest_framework.viewsets import ModelViewSet, ViewSet
from .serializers import UserRegisterSerializer, CustomUserSerializer
from rest_framework.generics import CreateAPIView
from .authentication import CSRFRequired, CookieJWTAuthentication
from django.contrib.auth import authenticate
from .utils import set_auth_cookies, delete_cookies, toggle_user_permission
from rest_framework.viewsets import ModelViewSet
from .permissions import IsSuperUser
from rest_framework.decorators import action
from django.utils import timezone


logger = logging.getLogger(__name__)
# Create your views here.

refresh_path = 'accounts/api/refresh'
User = get_user_model()

# Eu chamei o cookie, que contém o token de acesso, de access_token

class RefreshView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny, CSRFRequired]

    def post(self, request):
        refresh_token = request.COOKIES.get('refresh_token')

        if refresh_token is None:
            logger.warning('Tentativa de renovação de tokens sem o cookie de refresh')
            return Response({'erro': 'Ausência de token'}, status=status.HTTP_401_UNAUTHORIZED)

        try:
            token = RefreshToken(refresh_token)
            user_id = token['user_id']
            user = get_object_or_404(User, id=user_id)
            new_refresh_token = RefreshToken.for_user(user)
            new_access_token = str(new_refresh_token.access_token)
            token.blacklist()

            response = Response({'message': 'Access token, renovado com sucesso'})

            response.set_cookie(
                key='access_token',
                value=new_access_token,
                httponly=True,
                secure=config('COOKIE_SECURE', default=False, cast=bool), # Trocar para True em produção
                samesite='Lax'
            )

            response.set_cookie(
                key='refresh_token',
                value=new_refresh_token,
                httponly=True,
                secure=config('COOKIE_SECURE', default=False, cast=bool), # Trocar para True em produção
                samesite='Lax'
            )

            logger.info('Renovação dos tokens de acesso realizada com sucesso para user_id=%s', user_id)
            return response

        except TokenError:
            logger.warning('Tentativa de refresh com token inválido ou expirado. IP: %s', request.META.get('REMOTE_ADDR'))
            return Response({'erro': 'Token inválido'}, status=status.HTTP_401_UNAUTHORIZED)

class CsrfTokenView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def get(self, request):
        csrf_token = get_token(request)
        return Response({
            'csrf_token': csrf_token
        })

class RegisterUserView(CreateAPIView):
    serializer_class = UserRegisterSerializer
    permission_classes = [AllowAny, CSRFRequired]
    queryset = User.objects.all()

    def create(self, request, *args, **kwargs):
        seralizer = self.get_serializer(data=request.data)
        seralizer.is_valid(raise_exception=True)
        user = seralizer.save()

        headers = self.get_success_headers(seralizer.data)
        response = Response(
            {'message': 'Conta criada com sucesso'},
            status=status.HTTP_201_CREATED,
            headers=headers
        )

        logger.info("Cadastro realizado com sucesso. ID: %s", user.id)
        return set_auth_cookies(response, user)

class UserLoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny, CSRFRequired]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        if not email or not password:
            logger.warning("Tentativa de login sem email ou senha fornecidos")
            return Response(
                {'detail': 'E-mail e senha são obrigatórios.'},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(request, email=email, password=password)
        if not user:
            logger.warning("Falha de autenticação para o email: %s", email)
            return Response(
                {'erro': 'Email ou senha incorretos'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        response = Response({'message': 'Login realizado com sucesso'}, status=status.HTTP_200_OK)

        response = set_auth_cookies(response, user)

        logger.info("Sucesso para logar o usuário ID: %s", user.id)

        return response


class UserProfileView(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        serializer = CustomUserSerializer(request.user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def patch(self, request):
        serializer = CustomUserSerializer(
            instance=request.user,
            data=request.data,
            partial=True,
        )

        serializer.is_valid()
        serializer.save()

        logger.info("Usuário atualizado com sucesso; ID: %s", request.user.id)
        return Response({'message': 'Usuário atualizado com sucesso'}, status=status.HTTP_200_OK)

class UserLogoutView(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.COOKIES.get('refresh_token')

        cookies_names = ['access_token', 'refresh_token']

        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()
            except TokenError:
                logger.warning("Tentativa de deslogar usando um token inválido, ID: %s", request.user.id)
                return Response({'erro': 'Token inválido'}, status=status.HTTP_401_UNAUTHORIZED)
        else:
            logger.info("Logout realizado sem refresh_token no cookie. ID: %s", request.user.id)

        response = Response({'message': 'Logout realizado com sucesso'}, status=status.HTTP_200_OK)

        response = delete_cookies(response, cookies_names)

        logger.info("Usuario deslogado com sucesso; ID: %s", request.user.id)
        return response

class UserDeleteView(APIView):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAuthenticated]

    def delete(self, request):
        refresh_token = request.COOKIES.get('refresh_token')

        if refresh_token:
            try:
                user = request.user
                user_id = user.id
                token = RefreshToken(refresh_token)
                token.blacklist()
                if user.is_staff:
                    user = toggle_user_permission('is_active', user)
                    user.save(update_fields=["is_active"])
                    logger.warning("Conta de ADM desativada, ID: %s", user_id)
                else:
                    user.delete()
            except TokenError:
                logger.warning("Tentativa de deletar conta usando um token inválido, ID: %s", request.user.id)
                return Response({'erro': 'Token inválido'}, status=status.HTTP_401_UNAUTHORIZED)
        else:
            logger.warning("Tentativa de deletar conta sem refresh_token, ID: %s", request.user.id)
            return Response({'erro': 'Refresh token ausêncte'}, status=status.HTTP_401_UNAUTHORIZED)

        response = Response({'message': 'Conta deletada com sucesso'}, status=status.HTTP_200_OK)

        response = delete_cookies(response)

        logger.info("Usuario deletado com sucesso; ID: %s", user_id)
        return response


class UsersAdminViewSet(ModelViewSet):
    authentication_classes = [CookieJWTAuthentication]
    permission_classes = [IsAdminUser]
    serializer_class = CustomUserSerializer
    queryset = User.objects.all()
    http_method_names = ['get', 'patch', 'delete', 'head', 'options', 'trace']

    # a ideia aqui é que a permissão para deletar um usuário seja apenas de Super Usuário e não de admin
    def get_permissions(self):
        if self.action == "destroy":
            return [IsSuperUser()]
        return super().get_permissions()

    @action(methods=['patch'], detail=True, url_path="change-staff", url_name="change-staff", permission_classes=[IsSuperUser])
    def change_a_staff(self, request, pk):
        # apenas super usuário podem acessar esse método
        # basicamente, ele permite alterar o valor de is_staff de outro usuário

        user = self.get_object()
        user = toggle_user_permission('is_staff', user)
        user.save(update_fields=["is_staff"])

        logger.warning("Permissão de staff alterada, ID do usuário alterado: %s", user.id)

        return Response({'message': 'Permissão alterada com sucesso'}, status=status.HTTP_200_OK)

    @action(methods=['patch'], detail=True, url_path="change-superuser", url_name="change-superuser", permission_classes=[IsSuperUser])
    def change_super_user(self, request, pk):
        # apenas super usuário podem acessar esse método
        # basicamente, ele permite alterar o valor de is_superuser de outro usuário

        request_user = request.user

        user = self.get_object()

        if(user == request_user):
            logger.warning("Tentativa de um Super Usuario: %s; de tirar a prórpia permissão de SuperUser da API, ID: %s", request_user.id, user.id)
            return Response({'erro': 'Você não pode tirar a própria permissão de superusuario, idiota'}, status=status.HTTP_400_BAD_REQUEST)

        user = toggle_user_permission('is_superuser', user)
        user.save(update_fields=["is_superuser"])

        logger.warning("Permissão de super usuário alterada, ID do usuário alterado: %s", user.id)

        return Response({'message': 'Permissão alterada com sucesso'}, status=status.HTTP_200_OK)
    
    @action(methods=['patch'], detail=True, url_path="change-is-active", url_name="change-is-active", permission_classes=[IsAdminUser])
    def change_is_active(self, request, pk):
        # apenas super usuário podem acessar esse método
        # basicamente, ele permite alterar o valor de is_superuser de outro usuário

        request_user = request.user

        user = self.get_object()

        if(user.is_superuser and not request_user.is_superuser):
            logger.warning("Tentativa de um usuário is_staff ID: %s; de alterar o campo is_active de um super usuario: %s", request_user.id, user.id)
            return Response({'erro': 'Você não tem permissão para desativar um super usuario'}, status=status.HTTP_403_FORBIDDEN)

        if(request_user == user):
            logger.warning("Tentativa de um usuário ADMIN: %s; de se banir da API, ID: %s", request_user.id, user.id)
            return Response({'erro': 'Você não pode desativar a própria conta, idiota'}, status=status.HTTP_400_BAD_REQUEST)

        user = toggle_user_permission('is_active', user)
        user.save(update_fields=["is_active"])

        logger.warning("Permissão de is_active alterada, ID do usuário alterado: %s", user.id)

        return Response({'message': 'Permissão alterada com sucesso'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['patch'], url_name='update-last-patch', url_path='update-last-patch')
    def atualizar_last_seen_patch(self, request, pk=None):
        # essa função vai atualizar o campo last_seen_patch do usuário
        # assim ele não vai ver patch notes antigas

        user = request.user
        user.last_seen_patch = timezone.now()
        user.save(update_fields=["last_seen_patch"])

        return Response(
            {"last_seen_patch": user.last_seen_patch},
            status=status.HTTP_200_OK
        )
