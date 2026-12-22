// Controlador del boton Ganador (celebracion de victoria).
// Un solo toque. Sin restricciones de postura: es el estado final de victoria.
// Al terminar se queda en el ultimo fotograma (terminal: true en la animacion).
controladores.push({
    anim: 'ganador',
    tipo: 'simple',
    onClick: function() {
        animar('ganador', 'una');
    }
});
