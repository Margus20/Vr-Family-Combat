// Controlador del boton Corriendo.
// Reglas:
//   - No se puede activar estando agachado (bucleActivo === 'agachado' o 'bloqueo_agachado').
//   - No se puede activar estando en el aire (enAire === true).
//   - Toque corto: una secuencia de pasos rapidos y vuelve a posicion_inicial.
//   - Mantener: bucle de carrera hasta el borde de la pantalla.
//   - Toque corto estando en bucle: detiene la carrera y vuelve a posicion_inicial.
//   - Siempre vuelve a posicion_inicial al terminar, ignorando bucleRetorno.
controladores.push({
    anim: 'corriendo',
    tipo: 'loop',
    umbral: 400,

    onCorto: function() {
        // Condicion: no puede estar agachado ni en el aire.
        if (bucleActivo === 'agachado' || bucleActivo === 'bloqueo_agachado') {
            info.textContent = '⚠️ Debes estar DE PIE para correr';
            return;
        }
        if (enAire) {
            info.textContent = '⚠️ No puedes correr en el aire';
            return;
        }
        // Si ya esta corriendo en bucle, detenerlo y volver a posicion_inicial.
        if (bucleActivo === 'corriendo') {
            detenerBucle();
            bucleRetorno = 'posicion_inicial';
            setTimeout(function() { activarBucle('posicion_inicial'); }, 300);
            return;
        }
        // Toque corto: una secuencia de pasos rapidos. Siempre vuelve a posicion_inicial.
        bucleRetorno = 'posicion_inicial';
        if (bucleActivo) detenerBucle();
        animar('corriendo', 'una');
    },

    onMantener: function() {
        // Condicion: no puede estar agachado ni en el aire.
        if (bucleActivo === 'agachado' || bucleActivo === 'bloqueo_agachado') {
            info.textContent = '⚠️ Debes estar DE PIE para correr';
            return;
        }
        if (enAire) {
            info.textContent = '⚠️ No puedes correr en el aire';
            return;
        }
        // Mantener: bucle de carrera hasta el borde. Siempre vuelve a posicion_inicial.
        bucleRetorno = 'posicion_inicial';
        if (bucleActivo) detenerBucle();
        activarBucle('corriendo');
    },

    onSoltar: function() {
        // No hace nada al soltar: el bucle continua hasta el borde
        // o hasta que el usuario de un toque corto para detenerlo.
    }
});
