// Controlador del boton Voltereta apoyada en manos hacia atras.
// Un solo toque. Solo se activa DESDE DE PIE.
// Jamas agachado, jamas en el aire, jamas derribado.
// Es un recorrido rastrero (sin elevacion) que retrocede hacia atras.
controladores.push({
    anim: 'voltereta_apoyado_en_manos_atras',
    tipo: 'simple',
    onClick: function() {
        // No hacer la voltereta si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // Detectar postura ANTES de animar.
        const postura = detectarPostura();
        // No hacer la voltereta si esta en el aire.
        if (postura === 'aire') {
            info.textContent = '⚠️ No puedes hacer voltereta en el aire';
            return;
        }
        // No hacer la voltereta si esta agachado (solo desde de pie).
        if (postura === 'agachado') {
            info.textContent = '⚠️ La voltereta solo se hace de pie';
            return;
        }
        // Si no esta de pie, no hace nada (por seguridad).
        if (postura !== 'de_pie') {
            return;
        }
        // Al terminar, siempre vuelve a posicion inicial.
        bucleRetorno = 'posicion_inicial';
        animar('voltereta_apoyado_en_manos_atras', 'una');
    }
});
