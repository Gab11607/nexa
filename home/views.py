from django.shortcuts import render

def index(request):
    return render(request, 'home/index.html')

def login_view(request):
    # futuramente aqui entra lógica de autenticação
    return render(request, 'home/login.html')

def cadastro(request):
    # futuramente aqui entra lógica de criação de usuário
    return render(request, 'home/cadastro.html')

def feed_view(request):
    return render(request, 'home/feed.html')
def mensagens(request):
    return render(request, 'home/mensagens.html')

def notificacoes(request):
    return render(request, 'home/notificacoes.html')

def pesquisa(request):
    return render(request, 'home/pesquisa.html')
def comunidade_view(request):
    # O Django irá procurar 'comunidade.html' dentro da pasta 'home/templates/home/'
    return render(request, 'home/comunidade.html', {})
def perfi_view(request):
    # Certifique-se de que 'perfil.html' existe na pasta 'home/templates/home/'
    return render(request, 'home/perfi.html')