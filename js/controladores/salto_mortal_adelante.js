// Controlador del boton Salto mortal hacia adelante.
// Un solo toque. Solo se activa desde posicion inicial o agachado.
// Nunca desde el aire ni desde el suelo (derribado).
// Al terminar vuelve a la postura desde la que salto.
controladores.push({
    anim: 'salto_mortal_adelante',
    tipo: 'simple',
    onClick: function() {
        // No saltar si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // No saltar si ya esta en el aire.
        if (enAire) {
            info.textContent = '⚠️ No puedes hacer salto mortal en el aire';
            return;
        }
        // Detectar postura ANTES de animar.
        const postura = detectarPostura();
        // Solo permitir desde de_pie o agachado.
        if (postura !== 'de_pie' && postura !== 'agachado') {
            return;
        }
        // Al terminar, volver a la postura de origen.
        bucleRetorno = (postura === 'agachado') ? 'agachado' : 'posicion_inicial';
        animar('salto_mortal_adelante', 'una');
    }
});
