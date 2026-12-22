// Modulo: Escenarios. Pinta el fondo del area de pelea (#escenario) desde el array `escenarios`.
// El array es ACUMULATIVO: cada escenario nuevo se agrega en js/escenarios.js y AQUI no se toca nada.
// aplicarEscenario(i) pinta el escenario numero i. Si i no existe, no hace nada y avisa en consola.
// background-size: cover con position center bottom -> la imagen llena el area y el suelo queda
// anclado abajo, para que la linea de tierra de la foto nunca se recorte aunque cambie el tamano
// de la pantalla en la tableta.

function aplicarEscenario(i) {
    const area = document.getElementById('escenario');
    if (!area) { return; }
    const esc = (typeof escenarios !== 'undefined') ? escenarios[i] : null;
    if (!esc) { log('Sin escenario en indice ' + i, 'warn'); return; }
    area.style.backgroundImage = 'url("' + esc.archivo + '")';
    area.style.backgroundSize = 'cover';
    area.style.backgroundPosition = 'center bottom';
    area.style.backgroundRepeat = 'no-repeat';
    // El personaje pisa al SUELO global (9%). El campo esc.suelo (10) es la linea de tierra de la imagen.
    // Como generamos las imagenes con el suelo al 10%, el personaje queda 1% por debajo de la linea,
    // que es el truco para que no flote. esc.suelo queda como reserva para fotos reales o parallax.
    log('Escenario cargado: ' + esc.nombre, 'info');
}

// Al arrancar, pintar el primer escenario por defecto.
aplicarEscenario(0);
