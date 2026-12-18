// Animacion: Derribado al suelo (secuencia de 4 fotogramas, cae y se queda)
// terminal: true = al terminar NO vuelve a de pie, se queda en el ultimo frame.
// desplazamiento: -40 = cae un poco hacia atras.
// ajusteY: PORCENTAJE de la altura real del personaje en pantalla.
//          El motor mide personaje.offsetHeight y calcula los pixeles exactos.
//          Valor -12.5 viene del diagnostico: defeat_04 tiene 12.5% de hueco transparente abajo.
//          Si al probar queda un pelo flotando, sube a -14. Si se hunde, baja a -10.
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
    ajusteY: -12.5
};
