// Controlador principal. Solo construye los botones y arranca el juego.
// No tiene logica especifica de ningun boton. Esa logica vive en js/controladores/.

if (typeof window.log !== 'function') {
    window.log = function(msg, tipo) { console.log('[' + (tipo || 'info') + '] ' + msg); };
}

function construirBotones() {
    const cont = document.getElementById('botonera');
    if (!cont) { log('❌ No existe #botonera', 'error'); return; }
    botones.forEach(function(b) {
        const btn = document.createElement('button');
        btn.className = 'btn ' + b.clase;
        btn.textContent = b.etiqueta;
        btn.dataset.anim = b.anim;
        btn.addEventListener('contextmenu', function(e) { e.preventDefault(); });

        // Busca si este boton tiene un controlador especifico
        const ctrl = controladores.find(function(c) { return c.anim === b.anim; });

        if (ctrl && ctrl.tipo !== 'simple') {
            // Boton con comportamiento dual o de accion
            let acaboDeMantener = false;
            let tInicio = 0;
            let tm = null;
            const umbral = ctrl.umbral || 400;
            btn.addEventListener('touchstart', function(e) {
                acaboDeMantener = false;
                tInicio = Date.now();
                clearTimeout(tm);
                tm = setTimeout(function() {
                    acaboDeMantener = true;
                    if (ctrl.onMantener) ctrl.onMantener();
                }, umbral);
            }, { passive: true });
            btn.addEventListener('touchend', function(e) {
                clearTimeout(tm);
                if (ctrl.onSoltar) ctrl.onSoltar();
            }, { passive: true });
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                if (acaboDeMantener) { acaboDeMantener = false; return; }
                if (ctrl.onCorto) ctrl.onCorto();
            });
            btn.addEventListener('mouseleave', function() { clearTimeout(tm); });
        } else {
            // Boton simple, un solo click
            btn.onclick = function() {
                if (ctrl && ctrl.onClick) { ctrl.onClick(); return; }
                if (bucleActivo) detenerBucle();
                animar(b.anim, 'auto');
            };
        }
        cont.appendChild(btn);
        log('✅ boton "' + b.etiqueta + '" creado', 'info');
    });
}

window.addEventListener('load', function() {
    log('🚀 load disparado', 'info');
    if (typeof animaciones === 'undefined') {
        log('❌ Falta animaciones.js', 'error');
        info.textContent = '❌ Falta animaciones.js';
        return;
    }
    precargar();
    construirBotones();
    actualizarEtiquetas();
    setTimeout(function() { activarBucle('posicion_inicial'); }, 300);
});
