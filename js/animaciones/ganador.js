// Animacion: Ganador (celebracion de victoria, 4 fotogramas).
// terminal: true -> se queda en el ultimo fotograma (no vuelve a posicion inicial).
// Sin elevacion ni desplazamiento: se ejecuta en el sitio.
// fps: 2 = cada fotograma dura medio segundo, ritmo pausado de celebracion.
// Si aun lo ves rapido, bajalo a 1. Si lo ves muy lento, subelo a 3.

animaciones.ganador = {
    frames: [
        R + 'ganador/01.png',
        R + 'ganador/02.png',
        R + 'ganador/03.png',
        R + 'ganador/04.png'
    ],
    fps: 2,
    loop: false,
    terminal: true
};
