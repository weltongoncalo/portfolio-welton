document.addEventListener('DOMContentLoaded', () => {
    
    // Variáveis
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    // Função de Filtro
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove a classe 'active' de todos os botões
            filterButtons.forEach(b => b.classList.remove('active'));
            // Adiciona a classe 'active' no botão clicado
            btn.classList.add('active');

            const category = btn.getAttribute('data-cat');

            // Mostra ou esconde os cards
            projectCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-cat') === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Scroll Suave para links internos (Navegação)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// --- DARK MODE LOGIC ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    const body = document.body;

    // Função para atualizar o ícone
    const updateIcon = (isDark) => {
        if (isDark) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    };

    // 1. Verificar preferência salva no LocalStorage
    const savedTheme = localStorage.getItem('theme');
    
    // Se tiver salvo 'dark', aplica o tema
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        updateIcon(true);
    }

    // 2. Evento de Clique
    themeToggleBtn.addEventListener('click', () => {
        // Alterna a classe no body
        body.classList.toggle('dark-mode');
        
        // Verifica se ficou escuro
        const isDarkMode = body.classList.contains('dark-mode');
        
        // Atualiza ícone
        updateIcon(isDarkMode);

        // Salva a preferência
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    });     