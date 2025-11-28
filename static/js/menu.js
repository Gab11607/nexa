// home/static/js/menu.js

const menuIcon = document.querySelector('.menu-icon');
const sidebar = document.getElementById('sidebar');
const body = document.body;

function closeSidebar() {
    // Remove as classes para fechar a sidebar e retornar o container
    sidebar.classList.remove('open');
    body.classList.remove('sidebar-open');
}

function openSidebar() {
    // Adiciona as classes para abrir a sidebar e mover o container
    sidebar.classList.add('open');
    body.classList.add('sidebar-open');
}

// 1. Evento de clique para ABRIR/FECHAR no ícone (com toggle)
if (menuIcon && sidebar) {
    menuIcon.addEventListener('click', (event) => {
        // Para evitar que o clique no ícone "espalhe" para o body e feche imediatamente
        event.stopPropagation();
        
        // Alterna entre abrir e fechar
        if (sidebar.classList.contains('open')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });
}

// 2. Evento de clique para FECHAR ao clicar fora (no body/document)
document.addEventListener('click', (event) => {
    // Verifica se a sidebar está aberta E
    // se o clique NÃO foi dentro da sidebar E
    // se o clique NÃO foi no botão (menuIcon)
    
    // O método 'contains' verifica se um elemento é descendente do outro
    const isClickInsideSidebar = sidebar.contains(event.target);
    const isClickOnIcon = menuIcon.contains(event.target);

    if (sidebar.classList.contains('open') && !isClickInsideSidebar && !isClickOnIcon) {
        closeSidebar();
    }
});