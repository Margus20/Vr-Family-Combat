// Animacion: Salto (parabola con elevacion, un solo toque).
// elevacion: pixeles que sube el personaje en el punto mas alto de la parabola.
// fps: velocidad de los fotogramas.
// Tiempos en el aire = frames / fps. Con 7 frames a 7 fps son 1000 ms,
// tiempo suficiente para activar un golpe o patada en el aire.
// El fotograma del pico (jump_03) se repite 3 veces para dar sensacion de flotar.

animaciones.salto = {
    frames: [
        R + 'salto/jump_01.png',
        R + 'salto/jump_02.png',
        R + 'salto/jump_03.png',
        R + 'salto/jump_03.png',
        R + 'salto/jump_03.png',
        R + 'salto/jump_02.png',
        R + 'salto/jump_01.png'
    ],
    fps: 7,
    loop: false,
    elevacion: 120
};
