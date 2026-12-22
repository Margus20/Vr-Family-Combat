// Sistema de proyectiles (la pelota del poder).
// La pelota viaja en linea recta horizontal, independiente del personaje.
// Nace en la posicion del personaje y avanza segun la orientacion (1 derecha, -1 izquierda).
// Se desvanece al llegar al borde. El choque contra el adversario queda preparado
// en detectarChoqueProyectil() para cuando exista el segundo personaje.

// CALIBRACION: cambia estos numeros mirando la pantalla.
const PROYECTIL_ALTURA = 30;   // % del bottom. Sube si sale muy baja, baja si sale muy alta.
const PROYECTIL_ANCHO = 70;    // px de ancho de la pelota. Mas grande = pelota mas grande.
const PROYECTIL_PASO = 1.2;    // % que avanza por tick. Mas grande = vuela mas rapido.
const PROYECTIL_TICK = 30;     // milisegundos entre cada avance.

let proyectiles = [];
let loopProyectiles = null;

// Crea la pelota, la pone en el mismo contenedor que el personaje y la lanza.
function lanzarProyectil(imagen) {
    const img = document.createElement('img');
    img.src = imagen;
    img.style.position = 'absolute';
    img.style.width = PROYECTIL_ANCHO + 'px';
    img.style.height = 'auto';
    img.style.bottom = PROYECTIL_ALTURA + '%';
    img.style.zIndex = '5';
    img.style.transition = 'opacity 0.4s';
    // Nace en la posicion del personaje, con un pequeno offset hacia adelante.
    const x0 = Math.max(2, Math.min(96, posicionActual + 8 * orientacion));
    img.style.left = x0 + '%';
    // Anadirlo al mismo contenedor que el personaje para compartir coordenadas.
    (personaje.parentNode || document.body).appendChild(img);
    proyectiles.push({ el: img, x: x0, dir: orientacion });
    iniciarLoopProyectiles();
}

// Bucle que mueve TODAS las pelotas vivas. Se apaga solo cuando no queda ninguna.
function iniciarLoopProyectiles() {
    if (loopProyectiles) return; // ya esta corriendo
    loopProyectiles = setInterval(function() {
        for (let i = proyectiles.length - 1; i >= 0; i--) {
            const p = proyectiles[i];
            p.x += PROYECTIL_PASO * p.dir;
            // Choque contra adversario: por ahora no hay rival, devuelve false.
            if (detectarChoqueProyectil(p)) {
                apagarProyectil(p, i);
                continue;
            }
            // Salio de pantalla: desvanecer y eliminar.
            if (p.x > 97 || p.x < 2) {
                apagarProyectil(p, i);
                continue;
            }
            p.el.style.left = p.x + '%';
        }
        if (proyectiles.length === 0) {
            clearInterval(loopProyectiles);
            loopProyectiles = null;
        }
    }, PROYECTIL_TICK);
}

// Gancho de colision. Se conecta cuando exista el adversario con su posicion.
// Mientras no haya rival, la pelota nunca choca y se desvanece al borde.
function detectarChoqueProyectil(p) {
    return false;
}

// Efecto de fin de vida de la pelota: desvanecer y quitar del DOM.
function apagarProyectil(p, i) {
    p.el.style.opacity = '0';
    const el = p.el;
    setTimeout(function() {
        if (el.parentNode) el.parentNode.removeChild(el);
    }, 400);
    proyectiles.splice(i, 1);
}
