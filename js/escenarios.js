// Registro de escenarios. REGLA DE ORO: es un array ACUMULATIVO.
// Cada escenario nuevo se AGREGA al final como una linea mas.
// nombre: texto que se muestra en el selector (cuando lo hagamos).
// archivo: ruta de la imagen dentro de img/escenarios/.
// suelo: % desde abajo donde esta la linea de tierra de ESA imagen.
//        Si generas todas las imagenes con el suelo al 10%, va 10 en todas.
//        Solo cambia si una foto real tiene el horizonte en otro lugar.

const escenarios = [
    {
        nombre: 'Escuela Gregorio Mac Gregor',
        archivo: 'img/escenarios/escuela_macgregor.png',
        suelo: 10
    }
    // Aqui debajo se agregan los demas escenarios, cada uno con su bloque:
    // ,
    // { nombre: 'Playa de Cumana', archivo: 'img/escenarios/playa.png', suelo: 10 },
    // { nombre: 'Mirador del Avila', archivo: 'img/escenarios/avila.png', suelo: 10 },
];
