// ===== ALTERNADOR DE TEMA (DARK MODE / LIGHT MODE) =====

// Obtém o botão de alternância
const themeToggle = document.querySelector('.toggle-theme');
const html = document.documentElement;

// Define as classes dos temas
const DARK_THEME = 'dark-theme';
const LIGHT_THEME = 'light-theme';
const STORAGE_KEY = 'theme-preference';

// Função para obter o tema salvo no localStorage
function getSavedTheme() {
    return localStorage.getItem(STORAGE_KEY) || 'dark';
}

// Função para salvar o tema no localStorage
function saveTheme(theme) {
    localStorage.setItem(STORAGE_KEY, theme);
}

// Função para atualizar o tema
function setTheme(theme) {
    if (theme === 'light') {
        html.classList.remove(DARK_THEME);
        html.classList.add(LIGHT_THEME);
        themeToggle.textContent = '☀️';
        themeToggle.title = 'Alternar para dark mode';
        saveTheme('light');
    } else {
        html.classList.remove(LIGHT_THEME);
        html.classList.add(DARK_THEME);
        themeToggle.textContent = '🌙';
        themeToggle.title = 'Alternar para light mode';
        saveTheme('dark');
    }
}

// Função para alternar o tema
function toggleTheme() {
    const currentTheme = html.classList.contains(LIGHT_THEME) ? 'light' : 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
}

// Inicializa o tema ao carregar a página
function initTheme() {
    const savedTheme = getSavedTheme();
    setTheme(savedTheme);
}

// Adiciona o event listener ao botão
themeToggle.addEventListener('click', toggleTheme);

// Inicializa o tema quando o DOM está carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTheme);
} else {
    initTheme();
}
