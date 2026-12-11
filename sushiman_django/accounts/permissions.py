from rest_framework.permissions import BasePermission

class IsSuperUser(BasePermission):
    """
    Apenas superusuários podem ter acesso, nem admin qualquer passa.
    """


    message = "Apenas superusuários podem acessar este recurso."

    def has_permission(self, request, view):
        return bool(request.user and request.user.is_superuser)