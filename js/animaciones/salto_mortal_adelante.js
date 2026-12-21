// Animacion: Salto mortal hacia adelante (backflip invertido).
// Mismos 5 fotogramas del salto_mortal pero en orden inverso.
// elevacion: altura de la parabola (igual que el de atras).
// desplazamiento: pixeles que avanza (positivo = hacia adelante).
// Ajusta elevacion y desplazamiento si lo ves muy alto o muy lejos.

animaciones.salto_mortal_adelante = {
    frames: [
        R + 'salto_mortal/backflip_05.png',
        R + 'salto_mortal/backflip_04.png',
        R + 'salto_mortal/backflip_03.png',
        R + 'salto_mortal/backflip_02.png',
        R + 'salto_mortal/backflip_01.png'
    ],
    fps: 10,
    loop: false,
    elevacion: 120,
    desplazamiento: 80
};
