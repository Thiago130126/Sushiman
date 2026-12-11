from django.urls import path, include
from . import views
from rest_framework.routers import DefaultRouter

app_name = 'accounts'

router = DefaultRouter()

router.register(r'account', views.UsersAdminViewSet, basename="users-admin")

urlpatterns = [
    path('refresh/', views.RefreshView.as_view(), name='refresh_token'),
    path('csrf/', views.CsrfTokenView.as_view(), name='csrf_token'),
    path('register/', views.RegisterUserView.as_view(), name='register_user'),
    path('login/', views.UserLoginView.as_view(), name='login_user'),
    path('profile/me/', views.UserProfileView.as_view(), name='profile_user'),
    path('logout/', views.UserLogoutView.as_view(), name='logout_user'),
    path('delete/', views.UserDeleteView.as_view(), name='delete_user'),
    path('', include(router.urls)),
]