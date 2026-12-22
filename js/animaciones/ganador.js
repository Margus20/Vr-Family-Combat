// Animacion: Ganador (celebracion de victoria, 4 fotogramas).
// terminal: true -> se queda en el ultimo fotograma (no vuelve a posicion inicial).
// Sin elevacion ni desplazamiento: se ejecuta en el sitio.
// fps: cuanto dura cada fotograma. Ajustalo si la celebracion se ve muy rapida o muy lenta.

animaciones.ganador = {
    frames: [
        R + 'ganador/01.png',
        R + 'ganador/02.png',
        R + 'ganador/03.png',
        R + 'ganador/04.png'
    ],
    fps: 8,
    loop: false,
    terminal: true
};
