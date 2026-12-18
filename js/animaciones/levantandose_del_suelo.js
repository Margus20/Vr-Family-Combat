// Animacion: Levantandose del suelo (secuencia de 2 fotogramas, sube y vuelve a de pie)
// NO es terminal: al terminar vuelve a posicion_inicial (comportamiento por defecto del motor).
// ajusteY: porcentaje de la altura del personaje, se aplica al PRIMER fotograma (defeat_01)
//          para que empiece apoyado en el suelo, con continuidad desde el derribo.
//          -12.5 es un punto de partida (hueco parecido al del derribado). Afinable con el diagnostico.
animaciones.levantandose_del_suelo = {
    frames: [
        R + 'levantandose_del_suelo/defeat_01.png',
        R + 'levantandose_del_suelo/defeat_02.png'
    ],
    fps: 6,
    loop: false,
    ajusteY: -12.5
};
