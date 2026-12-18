// Animacion: Derribado al suelo (secuencia de 4 fotogramas, cae y se queda)
// terminal: true = al terminar NO vuelve a de pie, se queda en el ultimo frame.
// desplazamiento: -40 = cae un poco hacia atras.
// ajusteY: baja el fotograma final para que el personaje acostado toque el suelo.
//          El valor es en pixeles y va con signo negativo (bajar). Ajustalo probando.
animaciones.derribado_al_suelo = {
    frames: [
        R + 'derribado_al_suelo/defeat_01.png',
        R + 'derribado_al_suelo/defeat_02.png',
        R + 'derribado_al_suelo/defeat_03.png',
        R + 'derribado_al_suelo/defeat_04.png'
    ],
    fps: 6,
    loop: false,
    terminal: true,
    desplazamiento: -40,
    ajusteY: -58
};
