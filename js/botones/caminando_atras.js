// Boton: Caminando hacia atras (gris claro, lados)
// Carpeta de imagenes: img/marcos_tulio/caminando/ (4 fotogramas invertidos)
// Toque corto = una secuencia de pasos hacia atras. Mantener = camina hacia atras hasta el borde.
// No se puede activar agachado ni en el aire.
botones.push({
    anim: 'caminando_atras',
    etiqueta: 'Caminar atrás',
    clase: 'btn-gris-claro',
    dual: true,
    hold: 'loop'
});
