// Modulo: Overlay.
// Crea una segunda imagen que se dibuja ENCIMA del personaje.
// Asi los golpes en el aire no rompen la parabola del salto.

let overlayImg = null;
let overlayIntervalo = null;

// Crea el elemento overlay una sola vez al cargar
function crearOverlay() {
    if (overlayImg) return;
    overlayImg = document.createElement('img');
    overlayImg.id = 'overlay';
    overlayImg.style.position = 'absolute';
    overlayImg.style.pointerEvents = 'none'; // no bloquea clicks
    overlayImg.style.zIndex = '100'; // encima de todo
    overlayImg.style.display = 'none';
    document.getElementById('escenario').appendChild(overlayImg);
}

// Muestra el overlay con una animacion de fotogramas
// src: primer fotograma
// frames: array de rutas de fotogramas
// fps: velocidad
// callback: funcion a ejecutar cuando termine
function mostrarOverlay(frames, fps, callback) {
    if (!overlayImg) crearOverlay();
    // Posicionar sobre el personaje
    overlayImg.style.left = personaje.style.left;
    overlayImg.style.bottom = personaje.style.bottom;
    overlayImg.style.display = 'block';
    // Aplicar volteo si el personaje esta volteado
    if (personaje.classList.contains('volteado')) {
        overlayImg.style.transform = 'scaleX(-1)';
    } else {
        overlayImg.style.transform = '';
    }
    // Animar fotogramas
    let frame = 0;
    const total = frames.length;
    overlayImg.src = frames[0];
    if (overlayIntervalo) clearInterval(overlayIntervalo);
    overlayIntervalo = setInterval(function() {
        frame++;
        if (frame >= total) {
            clearInterval(overlayIntervalo);
            overlayIntervalo = null;
            ocultarOverlay();
            if (callback) callback();
        } else {
            overlayImg.src = frames[frame];
        }
    }, 1000 / fps);
}

// Oculta el overlay
function ocultarOverlay() {
    if (overlayImg) {
        overlayImg.style.display = 'none';
        overlayImg.src = '';
    }
}
