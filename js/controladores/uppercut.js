// Controlador del boton Uppercut.
// Un solo toque. Solo se activa desde de pie o agachado.
// Jamas en el aire, jamas derribado, jamas en otra postura.
controladores.push({
    anim: 'uppercut',
    tipo: 'simple',
    onClick: function() {
        // No golpear si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // Detectar postura ANTES de animar.
        const postura = detectarPostura();
        // No golpear si esta en el aire.
        if (postura === 'aire') {
            info.textContent = '⚠️ No puedes hacer uppercut en el aire';
            return;
        }
        // Solo permitir desde de_pie o agachado.
        if (postura !== 'de_pie' && postura !== 'agachado') {
            return;
        }
        // Al terminar, volver a la postura de origen.
        bucleRetorno = (postura === 'agachado') ? 'agachado' : 'posicion_inicial';
        animar('uppercut', 'una');
    }
});
