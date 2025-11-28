// home/static/js/peerfil.js (SUBSTITUA TODO O ARQUIVO POR ESTE)
// Seleções
const menuBtn = document.getElementById('menuBtn'); // botão do header
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const body = document.body;

// Funções de abrir/fechar
function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    body.classList.add('sidebar-open');
}

function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    body.classList.remove('sidebar-open');
}

function toggleSidebar() {
    if (sidebar.classList.contains('open')) closeSidebar();
    else openSidebar();
}

// 1) Clique no botão --> toggle (apenas UM listener)
if (menuBtn) {
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // evita que o click "vaze" para o document
        toggleSidebar();
    });
}

// 2) Clique no overlay fecha
if (overlay) {
    overlay.addEventListener('click', () => {
        closeSidebar();
    });
}

// 3) Clique fora da sidebar fecha (document)
document.addEventListener('click', (event) => {
    if (!sidebar) return;
    const isClickInsideSidebar = sidebar.contains(event.target);
    const isClickOnMenuBtn = menuBtn && menuBtn.contains(event.target);

    if (sidebar.classList.contains('open') && !isClickInsideSidebar && !isClickOnMenuBtn) {
        closeSidebar();
    }
});

// 4) Evita que click dentro da sidebar feche por propagação
if (sidebar) {
    sidebar.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}
