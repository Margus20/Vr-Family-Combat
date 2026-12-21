// Controlador del boton Golpe izquierdo.
// Un solo toque. Si la variante no existe, no hace nada.
// En el aire usa overlay para no romper la parabola del salto.
// Al terminar vuelve a la postura desde la que golpeo.
controladores.push({
    anim: 'golpe_izquierdo',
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
        const nombre = resolverGolpe('golpe_izquierdo');
        // Si la variante no existe, el personaje no hace nada.
        if (!nombre) {
            return;
        }
        // Si esta en el aire, usar overlay para no romper la parabola.
        if (postura === 'aire') {
            const anim = animaciones[nombre];
            mostrarOverlay(anim.frames, anim.fps, function() {
                // Cuando termine el overlay, no hacer nada especial.
                // El salto sigue su curso normalmente.
            });
            return;
        }
        // Si esta de pie o agachado, animar normal y volver a la postura de origen.
        bucleRetorno = (postura === 'agachado') ? 'agachado' : 'posicion_inicial';
        animar(nombre, 'una');
    }
});
