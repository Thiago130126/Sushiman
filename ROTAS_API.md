# Rotas da API

Para gerar a lista automaticamente, use o comando do pacote `django-extensions`:

```bash
docker compose exec backend python manage.py show_urls
```

> As variações com sufixo de formato (`\.<format>`, como `/produtos.json`) foram omitidas para facilitar a leitura. Todo recurso de router as possui.

## Rotas do admin padrão do Django

| URL | View | Nome da rota |
| --- | --- | --- |
| `/admin/` | `django.contrib.admin.sites.index` | `admin:index` |
| `/admin/<app_label>/` | `django.contrib.admin.sites.app_index` | `admin:app_list` |
| `/admin/<url>` | `django.contrib.admin.sites.catch_all_view` | — |
| `/admin/auth/group/` | `django.contrib.admin.options.changelist_view` | `admin:auth_group_changelist` |
| `/admin/auth/group/<path:object_id>/` | `django.views.generic.base.RedirectView` | — |
| `/admin/auth/group/<path:object_id>/change/` | `django.contrib.admin.options.change_view` | `admin:auth_group_change` |
| `/admin/auth/group/<path:object_id>/delete/` | `django.contrib.admin.options.delete_view` | `admin:auth_group_delete` |
| `/admin/auth/group/<path:object_id>/history/` | `django.contrib.admin.options.history_view` | `admin:auth_group_history` |
| `/admin/auth/group/add/` | `django.contrib.admin.options.add_view` | `admin:auth_group_add` |
| `/admin/autocomplete/` | `django.contrib.admin.sites.autocomplete_view` | `admin:autocomplete` |
| `/admin/jsi18n/` | `django.contrib.admin.sites.i18n_javascript` | `admin:jsi18n` |
| `/admin/login/` | `django.contrib.admin.sites.login` | `admin:login` |
| `/admin/logout/` | `django.contrib.admin.sites.logout` | `admin:logout` |
| `/admin/password_change/` | `django.contrib.admin.sites.password_change` | `admin:password_change` |
| `/admin/password_change/done/` | `django.contrib.admin.sites.password_change_done` | `admin:password_change_done` |
| `/admin/r/<path:content_type_id>/<path:object_id>/` | `django.contrib.contenttypes.views.shortcut` | `admin:view_on_site` |
| `/admin/token_blacklist/blacklistedtoken/` | `django.contrib.admin.options.changelist_view` | `admin:token_blacklist_blacklistedtoken_changelist` |
| `/admin/token_blacklist/blacklistedtoken/<path:object_id>/` | `django.views.generic.base.RedirectView` | — |
| `/admin/token_blacklist/blacklistedtoken/<path:object_id>/change/` | `django.contrib.admin.options.change_view` | `admin:token_blacklist_blacklistedtoken_change` |
| `/admin/token_blacklist/blacklistedtoken/<path:object_id>/delete/` | `django.contrib.admin.options.delete_view` | `admin:token_blacklist_blacklistedtoken_delete` |
| `/admin/token_blacklist/blacklistedtoken/<path:object_id>/history/` | `django.contrib.admin.options.history_view` | `admin:token_blacklist_blacklistedtoken_history` |
| `/admin/token_blacklist/blacklistedtoken/add/` | `django.contrib.admin.options.add_view` | `admin:token_blacklist_blacklistedtoken_add` |
| `/admin/token_blacklist/outstandingtoken/` | `django.contrib.admin.options.changelist_view` | `admin:token_blacklist_outstandingtoken_changelist` |
| `/admin/token_blacklist/outstandingtoken/<path:object_id>/` | `django.views.generic.base.RedirectView` | — |
| `/admin/token_blacklist/outstandingtoken/<path:object_id>/change/` | `django.contrib.admin.options.change_view` | `admin:token_blacklist_outstandingtoken_change` |
| `/admin/token_blacklist/outstandingtoken/<path:object_id>/delete/` | `django.contrib.admin.options.delete_view` | `admin:token_blacklist_outstandingtoken_delete` |
| `/admin/token_blacklist/outstandingtoken/<path:object_id>/history/` | `django.contrib.admin.options.history_view` | `admin:token_blacklist_outstandingtoken_history` |
| `/admin/token_blacklist/outstandingtoken/add/` | `django.contrib.admin.options.add_view` | `admin:token_blacklist_outstandingtoken_add` |

# Rotas criadas por este que vos fala

## App Accounts

| URL | View | Nome da rota |
| --- | --- | --- |
| `/api/accounts/csrf/` | `accounts.views.CsrfTokenView` | `accounts:csrf_token` |
| `/api/accounts/delete/` | `accounts.views.UserDeleteView` | `accounts:delete_user` |
| `/api/accounts/login/` | `accounts.views.UserLoginView` | `accounts:login_user` |
| `/api/accounts/logout/` | `accounts.views.UserLogoutView` | `accounts:logout_user` |
| `/api/accounts/profile/me/` | `accounts.views.UserProfileView` | `accounts:profile_user` |
| `/api/accounts/refresh/` | `accounts.views.RefreshView` | `accounts:refresh_token` |
| `/api/accounts/register/` | `accounts.views.RegisterUserView` | `accounts:register_user` |
| `/api/accounts/account/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-list` |
| `/api/accounts/account/<pk>/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-detail` |
| `/api/accounts/account/<pk>/change-is-active/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-change-is-active` |
| `/api/accounts/account/<pk>/change-staff/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-change-staff` |
| `/api/accounts/account/<pk>/change-superuser/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-change-superuser` |
| `/api/accounts/account/update-last-patch/` | `accounts.views.UsersAdminViewSet` | `accounts:users-admin-update-last-patch` |

## App Inventory

| URL | View | Nome da rota |
| --- | --- | --- |
| `/api/inventory/` | `rest_framework.routers.APIRootView` | `inventory:api-root` |
| `/api/inventory/entradas/` | `inventory.views.EntradaEstoqueCRUDView` | `inventory:entradas-list` |
| `/api/inventory/entradas/<pk>/` | `inventory.views.EntradaEstoqueCRUDView` | `inventory:entradas-detail` |
| `/api/inventory/ingredientes/` | `inventory.views.IngredienteCRUDView` | `inventory:ingredientes-list` |
| `/api/inventory/ingredientes/<pk>/` | `inventory.views.IngredienteCRUDView` | `inventory:ingredientes-detail` |
| `/api/inventory/perdas/` | `inventory.views.PerdaCRUDView` | `inventory:perdas-list` |
| `/api/inventory/perdas/<pk>/` | `inventory.views.PerdaCRUDView` | `inventory:perdas-detail` |
| `/api/inventory/receitas/` | `inventory.views.ReceitaCRUDView` | `inventory:receitas-list` |
| `/api/inventory/receitas/<pk>/` | `inventory.views.ReceitaCRUDView` | `inventory:receitas-detail` |

## App Orders

| URL | View | Nome da rota |
| --- | --- | --- |
| `/api/orders/` | `rest_framework.routers.APIRootView` | `orders:api-root` |
| `/api/orders/admin/pedido/` | `orders.views.PedidoAdminViewSet` | `orders:admin-pedido-list` |
| `/api/orders/admin/pedido/<pk>/` | `orders.views.PedidoAdminViewSet` | `orders:admin-pedido-detail` |
| `/api/orders/admin/pedido/<pk>/status/` | `orders.views.PedidoAdminViewSet` | `orders:admin-pedido-status` |
| `/api/orders/consumo/` | `orders.views.ConsumoViewSet` | `orders:consumo-pedido-list` |
| `/api/orders/consumo/<pk>/` | `orders.views.ConsumoViewSet` | `orders:consumo-pedido-detail` |
| `/api/orders/pedido/` | `orders.views.PedidoClienteViewSet` | `orders:cliente-pedido-list` |
| `/api/orders/pedido/<pk>/` | `orders.views.PedidoClienteViewSet` | `orders:cliente-pedido-detail` |

## App Patch Notes

| URL | View | Nome da rota |
| --- | --- | --- |
| `/api/patch_notes/` | `rest_framework.routers.APIRootView` | `patch_notes:api-root` |
| `/api/patch_notes/patch_notes/` | `patch_notes.views.PatchNoteCRUDViewSet` | `patch_notes:admin-patch-list` |
| `/api/patch_notes/patch_notes/<pk>/` | `patch_notes.views.PatchNoteCRUDViewSet` | `patch_notes:admin-patch-detail` |
| `/api/patch_notes/patch_notes/<pk>/publicar/` | `patch_notes.views.PatchNoteCRUDViewSet` | `patch_notes:admin-patch-publicar` |
| `/api/patch_notes/patch_notes/last-post/` | `patch_notes.views.PatchNoteCRUDViewSet` | `patch_notes:admin-patch-last-post` |

## App Products

| URL | View | Nome da rota |
| --- | --- | --- |
| `/api/products/` | `rest_framework.routers.APIRootView` | `products:api-root` |
| `/api/products/admin/produtos/` | `products.views.ProdutoAdminViewSet` | `products:admin-produtos-list` |
| `/api/products/admin/produtos/<pk>/` | `products.views.ProdutoAdminViewSet` | `products:admin-produtos-detail` |
| `/api/products/cardapio/produtos/` | `products.views.ProdutoCardapioViewSet` | `products:cardapio-produtos-list` |
| `/api/products/cardapio/produtos/<pk>/` | `products.views.ProdutoCardapioViewSet` | `products:cardapio-produtos-detail` |
