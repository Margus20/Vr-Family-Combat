// Modulo: Normalizador de escala.
// Mide la cabeza de cada imagen al inicio y aplica scale() automatico
// para que todas las cabezas midan lo mismo en pantalla.
// Respeta excepciones: no normaliza poses acostadas ni brazos arriba.

const factoresEscala = {};
let cabezaReferencia = 0;

// Mide el ancho de la cabeza de una imagen (franjas superiores del bounding box)
function medirCabeza(src) {
    return new Promise(function(resolve) {
        const img = new Image();
        img.onload = function() {
            const c = document.createElement('canvas');
            c.width = img.width;
            c.height = img.height;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0);
            const d = ctx.getImageData(0, 0, img.width, img.height).data;
            let minX = img.width, maxX = 0, minY = img.height, maxY = 0, area = 0;
            for (let y = 0; y < img.height; y++) {
                for (let x = 0; x < img.width; x++) {
                    if (d[(y * img.width + x) * 4 + 3] > 10) {
                        area++;
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }
            if (area === 0) { resolve(0); return; }
            const altoBB = maxY - minY;
            const franja = Math.max(6, Math.round(altoBB * 0.10));
            let hMinX = img.width, hMaxX = 0;
            for (let y = minY; y < Math.min(img.height, minY + franja); y++) {
                for (let x = 0; x < img.width; x++) {
                    if (d[(y * img.width + x) * 4 + 3] > 10) {
                        if (x < hMinX) hMinX = x;
                        if (x > hMaxX) hMaxX = x;
                    }
                }
            }
            resolve(hMaxX - hMinX);
        };
        img.onerror = function() { resolve(0); };
        img.src = src;
    });
}

// Precalcula los factores de escala para todas las imagenes
async function precalcularFactoresEscala() {
    if (cabezaReferencia === 0) {
        // Medir la referencia (primer fotograma de posicion_inicial)
        const refSrc = animaciones.posicion_inicial.frames[0];
        cabezaReferencia = await medirCabeza(refSrc);
        if (cabezaReferencia === 0) {
            console.warn('Normalizador: no se pudo medir la cabeza de referencia');
            return;
        }
    }

    // Medir todas las animaciones
    const promesas = [];
    Object.keys(animaciones).forEach(function(nombre) {
        const anim = animaciones[nombre];
        anim.frames.forEach(function(src) {
            if (factoresEscala[src]) return; // ya medido
            promesas.push(
                medirCabeza(src).then(function(cabeza) {
                    if (cabeza === 0) {
                        factoresEscala[src] = 1.0;
                        return;
                    }
                    const factor = cabezaReferencia / cabeza;
                    // Si el factor es muy extremo (<0.5), probablemente es brazos arriba
                    // No normalizar en ese caso
                    if (factor < 0.5 || factor > 2.0) {
                        factoresEscala[src] = 1.0;
                    } else {
                        factoresEscala[src] = factor;
                    }
                })
            );
        });
    });
    await Promise.all(promesas);
    console.log('Normalizador: factores precalculados para', Object.keys(factoresEscala).length, 'imagenes');
}

// Aplica la normalizacion de escala al personaje
// Se llama despues de cada cambio de personaje.src
function aplicarNormalizacion() {
    const src = personaje.src;
    const factor = factoresEscala[src] || 1.0;
    const volteado = personaje.classList.contains('volteado');

    // Si el factor esta entre 0.9 y 1.1, no aplicar (dentro del rango aceptable)
    const factorAplicar = (factor >= 0.9 && factor <= 1.1) ? 1.0 : factor;

    if (factorAplicar !== 1.0 || volteado) {
        let transform = '';
        if (volteado) transform += 'scaleX(-1) ';
        if (factorAplicar !== 1.0) transform += 'scale(' + factorAplicar + ')';
        personaje.style.transform = transform.trim();
    } else {
        personaje.style.transform = '';
    }
}
