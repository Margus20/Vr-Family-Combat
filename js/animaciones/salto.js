// Animacion: Salto (parabola con elevacion, un solo toque)
// elevacion: pixeles que sube el personaje en el punto mas alto de la parabela.
// fps: velocidad de los fotogramas (8 = salto de medio segundo aprox).
// Ajusta elevacion si lo ves muy alto o muy bajo.

animaciones.salto = {
    frames: [
        R + 'salto/jump_01.png',
        R + 'salto/jump_02.png',
        R + 'salto/jump_03.png'
    ],
    fps: 8,
    loop: false,
    elevacion: 180
};
