// Controlador del boton Salto.
// Un solo toque. No salta si esta derribado ni si ya esta en el aire.
// Al terminar vuelve a posicion_inicial.
controladores.push({
    anim: 'salto',
    tipo: 'simple',
    onClick: function() {
        // No saltar si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // No saltar si ya esta en el aire (evita saltos dobles).
        if (enAire) {
            return;
        }
        // Al terminar, volver a posicion inicial.
        bucleRetorno = 'posicion_inicial';
        animar('salto', 'una');
    }
});
