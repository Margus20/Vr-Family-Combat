const personaje = document.getElementById('personaje');
const info = document.getElementById('info');

// Iniciar con idle animado automáticamente cuando carga la página
window.addEventListener('load', () => {
    setTimeout(() => animar('idle'), 300);
});
