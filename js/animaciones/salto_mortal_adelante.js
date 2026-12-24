// Animacion: Salto mortal hacia adelante (backflip invertido).
// Mismos 5 fotogramas del salto_mortal pero en orden inverso,
// con el pico (backflip_03) repetido 3 veces para dar sensacion de flotar
// y permitir activar golpes o patadas en el aire.
// desplazamiento: pixeles que avanza (positivo = hacia adelante).
// Tiempos en el aire = 7 frames / 8 fps = 875 ms, mas el arco alto.

animaciones.salto_mortal_adelante = {
    frames: [
        R + 'salto_mortal/backflip_05.png',
        R + 'salto_mortal/backflip_04.png',
        R + 'salto_mortal/backflip_03.png',
        R + 'salto_mortal/backflip_03.png',
        R + 'salto_mortal/backflip_03.png',
        R + 'salto_mortal/backflip_02.png',
        R + 'salto_mortal/backflip_01.png'
    ],
    fps: 8,
    loop: false,
    elevacion: 140,
    desplazamiento: 100
};
