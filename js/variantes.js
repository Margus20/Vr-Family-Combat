// Modulo: Variantes de golpes.
// Un boton logico (ej golpe_derecho) elige la animacion segun la postura.
// Posturas: 'de_pie', 'agachado', 'aire'.
// EXCEPCION (solo AGACHADO): golpe derecho reutiliza golpe izquierdo agachado,
// porque es el unico golpe agachado que existe. En el aire NO hay excepcion ni
// respaldo de pie: cada boton usa su propio fotograma de aire.
// EN EL AIRE: no se anima (eso cortaria la parabola del salto). Se pinta el
// fotograma de aire como OVERLAY encima del personaje, y se devuelve null para
// que el controlador NO llame a animar(). El salto sigue su arco intacto.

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

// Aviso naranja cuando falta la animacion de aire (no se usa respaldo de pie).
function mostrarOverlayAire(nombreGolpe) {
    let aviso = document.getElementById('overlay-aire-aviso');
    if (!aviso) {
        aviso = document.createElement('div');
        aviso.id = 'overlay-aire-aviso';
        aviso.style.cssText = 'position:fixed; top:20%; left:50%; transform:translateX(-50%); background:rgba(255,165,0,0.9); color:#000; padding:15px 25px; border-radius:10px; font-size:18px; font-weight:bold; z-index:10000; box-shadow:0 4px 15px rgba(0,0,0,0.5); text-align:center;';
        document.body.appendChild(aviso);
    }
    aviso.textContent = '⚠️ ' + nombreGolpe + ' en el aire (falta fotograma)';
    aviso.style.display = 'block';
    setTimeout(function() { aviso.style.display = 'none'; }, 800);
}

function resolverGolpe(logico) {
    const v = variantes[logico];
    if (!v) return null;
    const postura = detectarPostura();
    const nombre = v[postura];

    // EN EL AIRE: pintar como overlay, NO como animacion (asi no se corta el salto).
    if (postura === 'aire') {
        if (!nombre || !animaciones[nombre] || !animaciones[nombre].frames.length) {
            mostrarOverlayAire(logico); // sin respaldo de pie
            return null;
        }
        const a = animaciones[nombre];
        mostrarOverlay(a.frames, a.fps || 14); // se dibuja encima, el salto sigue
        return null; // null = el controlador no llama a animar()
    }

    // DE PIE o AGACHADO: comportamiento normal, se anima.
    if (!nombre || !animaciones[nombre]) return null;
    return nombre;
}
