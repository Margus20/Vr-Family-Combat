// Animacion: Voltereta apoyada en manos hacia atras (estilo gimnasta, rastrera).
// Mismos 5 fotogramas de la voltereta hacia adelante pero en orden inverso.
// Sin elevacion: siempre hay una extremidad en contacto con el suelo.
// desplazamiento: pixeles que retrocede (negativo = hacia atras).
// Ajusta desplazamiento si la ves muy corta o muy larga.

animaciones.voltereta_apoyado_en_manos_atras = {
    frames: [
        R + 'voltereta_apoyado_en_manos/flip_05.png',
        R + 'voltereta_apoyado_en_manos/flip_04.png',
        R + 'voltereta_apoyado_en_manos/flip_03.png',
        R + 'voltereta_apoyado_en_manos/flip_02.png',
        R + 'voltereta_apoyado_en_manos/flip_01.png'
    ],
    fps: 12,
    loop: false,
    desplazamiento: -100
};
