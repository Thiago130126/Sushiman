from decouple import config
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError
import logging
from rest_framework import status
from django.conf import settings

logger = logging.getLogger(__name__)

lifetime_access = settings.SIMPLE_JWT["ACCESS_TOKEN_LIFETIME"]
lifetime_refresh = settings.SIMPLE_JWT["REFRESH_TOKEN_LIFETIME"]

def set_auth_cookies(response, user):
    refresh_token = RefreshToken.for_user(user)
    access_token = str(refresh_token.access_token)
    cookie_secure = config('COOKIE_SECURE', default=False, cast=bool)

    cookies = {
        'access_token': {
            'value': access_token,
            'lifetime': lifetime_access.total_seconds()
        },
        'refresh_token': {
            'value': str(refresh_token),
            'lifetime': lifetime_refresh.total_seconds()
        } 
    }

    for nome, dados in cookies.items():
        response.set_cookie(
            key=nome,
            value=dados['value'],
            max_age=dados['lifetime'],
            httponly=True,
            secure=cookie_secure,
            samesite='Lax'
        )

    return response

def delete_cookies(response, cookies_names=None):

    if cookies_names is None:
        cookies_names = ['access_token', 'refresh_token']
    
    for cookie in cookies_names:
        response.delete_cookie(cookie)

    return response


def toggle_user_permission(atributo, user):
    # essa função vai alterar um atributo de permissão de um objeto de usuário
    # trabalho incompleto
    # usar getattr e setattr
    # to com sono
    # com esse desacoplamento a view de deletar conta poderá desativar uma conta admin ao invés de apaga-la

    allowed_attributes = ["is_staff", "is_active", "is_superuser"]

    if atributo not in allowed_attributes:
        raise ValueError(f"Campo inválido. Campos permitidos: {allowed_attributes}")


    valor_campo = getattr(user, atributo)
    setattr(user, atributo, not valor_campo)

    return user