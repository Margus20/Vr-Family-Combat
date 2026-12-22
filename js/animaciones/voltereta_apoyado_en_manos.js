// Animacion: Voltereta apoyada en manos (estilo gimnasta, rastrera).
// Sin elevacion: siempre hay una extremidad en contacto con el suelo.
// desplazamiento: pixeles que avanza (positivo = hacia adelante).
// Ajusta desplazamiento si la ves muy corta o muy larga.

animaciones.voltereta_apoyado_en_manos = {
    frames: [
        R + 'voltereta_apoyado_en_manos/flip_01.png',
        R + 'voltereta_apoyado_en_manos/flip_02.png',
        R + 'voltereta_apoyado_en_manos/flip_03.png',
        R + 'voltereta_apoyado_en_manos/flip_04.png',
        R + 'voltereta_apoyado_en_manos/flip_05.png'
    ],
    fps: 12,
    loop: false,
    desplazamiento: 100
};
