// Animacion: Salto mortal hacia atras (backflip).
// elevacion: altura de la parabela.
// desplazamiento: pixeles que retrocede (negativo = hacia atras).
// fps: velocidad de los 5 fotogramas.
// Ajusta elevacion y desplazamiento si lo ves muy alto o muy lejos.

animaciones.salto_mortal = {
    frames: [
        R + 'salto_mortal/backflip_01.png',
        R + 'salto_mortal/backflip_02.png',
        R + 'salto_mortal/backflip_03.png',
        R + 'salto_mortal/backflip_04.png',
        R + 'salto_mortal/backflip_05.png'
    ],
    fps: 10,
    loop: false,
    elevacion: 120,
    desplazamiento: -80
};
