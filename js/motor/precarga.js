// Modulo: Precarga del motor.
// Carga todas las imagenes en memoria antes de empezar
// y precalcula los factores de escala para el normalizador.

async function precargar() {
    // Cargar imagenes en memoria
    Object.values(animaciones).forEach(function(a) {
        a.frames.forEach(function(f) {
            const img = new Image();
            img.src = f;
        });
    });
    // Precalcular factores de escala (nuevo)
    await precalcularFactoresEscala();
}
