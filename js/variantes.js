// Modulo: Variantes de golpes.
// Un boton logico (ej golpe_derecho) elige la animacion segun la postura.
// Posturas: 'de_pie', 'agachado', 'aire'.
// Si la variante de la postura actual NO existe, el personaje NO hace nada.
// EXCEPCION: el golpe derecho agachado reutiliza el golpe izquierdo agachado
// porque es el unico golpe agachado que existe.

function detectarPostura() {
    if (enAire) return 'aire';
    const pose = bucleActivo || animacionActual;
    if (pose === 'agachado' || pose === 'bloqueo_agachado') return 'agachado';
    return 'de_pie';
}

const variantes = {
    golpe_derecho: {
        de_pie:   'golpe_derecho_de_pie',
        agachado: 'golpe_izquierdo_agachado', // EXCEPCION: reutiliza el izquierdo
        aire:     'golpe_derecho_aire'
    },
    golpe_izquierdo: {
        de_pie:   'golpe_izquierdo_de_pie',
        agachado: 'golpe_izquierdo_agachado',
        aire:     'golpe_izquierdo_aire'
    },
    patada_derecha: {
        de_pie:   'patada_derecha_de_pie',
        agachado: 'patada_derecha_agachado',
        aire:     'patada_derecha_aire'
    },
    patada_izquierda: {
        de_pie:   'patada_izquierda_de_pie',
        agachado: 'patada_izquierda_agachado',
        aire:     'patada_izquierda_aire'
    }
};

function resolverGolpe(logico) {
    const v = variantes[logico];
    if (!v) return null;
    const postura = detectarPostura();
    const nombre = v[postura];
    if (!nombre || !animaciones[nombre]) return null;
    return nombre;
}
