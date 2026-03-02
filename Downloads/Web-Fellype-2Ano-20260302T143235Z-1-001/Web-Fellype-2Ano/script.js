console.log('script.js carregado');

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM carregado — preparando interações');
    const botao = document.getElementById('botao');
    if (botao) {
        console.log('botao encontrado — adicionando listener de clique');
        botao.addEventListener('click', () => {
            console.log('evento: clique no botao');
            fazerRezar();
        });
    } else {
        console.log('botao não encontrado nesta página');
    }
    const overlay = document.getElementById('car-overlay');
    const closeBtn = document.getElementById('close-overlay');
    if (overlay && closeBtn) {
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('show');
            overlay.setAttribute('aria-hidden', 'true');
        });
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('show');
                overlay.setAttribute('aria-hidden', 'true');
            }
        });
    }
});

function fazerRezar() {
    console.log('fazerRezar() chamado — exibindo alert para usuário');
    alert('voce apertou o botao');
    const overlay = document.getElementById('car-overlay');
    if (overlay) {
        overlay.classList.add('show');
        overlay.setAttribute('aria-hidden', 'false');
    }
}
