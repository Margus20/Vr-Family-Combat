// Registro de personajes. Cada personaje es una cajita con su carpeta de imagenes,
// su posicion de nacimiento (spawn, % desde la izquierda) y su suelo (% desde abajo).
//
// REGLA DE ORO (decision de diseno): la estructura de carpetas es IGUAL para todos.
// Cambia SOLO el nombre de la carpeta raiz. Movimientos, fotogramas y rutas internas
// son identicos por diseno, para que todo sea simetrico y justo entre personajes.
//
// activo: false = el personaje esta declarado pero AUN NO se carga ni se pinta,
//         porque todavia no tiene todas sus carpetas de imagenes.
//         Cuando termines de subirle todas las carpetas, cambias activo a true.
//
// spawn: con UN solo personaje activo va al centro (50) para que no se vea cojo.
//        Cuando haya DOS activos, el humano pasa a 33 y el otro a 67 (un tercio de cada borde).

const jugadores = [
    {
        nombre: 'Marcos Tulio',
        carpeta: 'img/marcos_tulio/',
        spawn: 50,
        suelo: 9,
        activo: true
    },
    {
        nombre: 'Mirian',
        carpeta: 'img/mirian/',
        spawn: 67,
        suelo: 9,
        activo: false
    }
    // Aqui debajo se agregan los que vengan, con la misma forma:
    // ,
    // { nombre: 'Otro', carpeta: 'img/otro/', spawn: 33, suelo: 9, activo: false }
];
