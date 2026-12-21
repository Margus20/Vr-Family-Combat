// Controlador del boton Golpe derecho.
// Un solo toque. Si la variante no existe, no hace nada.
// Al terminar vuelve a la postura desde la que golpeo.
controladores.push({
    anim: 'golpe_derecho',
    tipo: 'simple',
    onClick: function() {
        // No golpear si esta derribado en el suelo.
        if (enSuelo) {
            info.textContent = '⚠️ Estás derribado, levántate primero';
            return;
        }
        // Detectar postura ANTES de animar.
        const postura = detectarPostura();
        // Resolver que animacion concreta usar segun la postura.
        const nombre = resolverGolpe('golpe_derecho');
        // Si la variante no existe, el personaje no hace nada.
        if (!nombre) {
            return;
        }
        // Al terminar, volver a la postura de origen.
        bucleRetorno = (postura === 'agachado') ? 'agachado' : 'posicion_inicial';
        animar(nombre, 'una');
    }
});
