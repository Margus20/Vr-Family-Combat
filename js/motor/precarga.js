// Modulo: Precarga del motor.
// Carga todas las imagenes en memoria antes de empezar.

function precargar() {
    Object.values(animaciones).forEach(function(a) {
        a.frames.forEach(function(f) {
            const img = new Image();
            img.src = f;
        });
    });
}
