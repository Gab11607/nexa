from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', views.login_view, name='login'),
    path('cadastro/', views.cadastro, name='cadastro'),
    path('feed/', views.feed_view, name='feed'),
    path('mensagens/', views.mensagens, name='mensagens'),
    path('notificacoes/', views.notificacoes, name='notificacoes'),
    path('pesquisa/', views.pesquisa, name='pesquisa'),
    path('comunidade/', views.comunidade_view, name='comunidade'),
    path('perfi/', views.perfi_view, name='perfi'),
]
