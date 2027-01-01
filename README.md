# Web de NAUTA

https://nauta-obj.github.io

## Cómo editar la web sin programar

1. Abrí https://nauta-obj.github.io/editar.html
2. Agregá o cambiá proyectos, textos o datos de contacto.
3. Tocá **Vista previa** para ver cómo queda.
4. Tocá **Publicar cambios**. Se descarga `cambios-web.zip`.
5. Extraé el zip, entrá a la carpeta y arrastrá todo su contenido a [la página de subida de GitHub](https://github.com/nauta-obj/nauta-obj.github.io/upload/main).
6. Tocá **Commit changes**. En unos minutos se ve en la web (si no, recargá con Ctrl + F5).

Para un proyecto alcanza con el nombre y una foto cuadrada. Si todavía no está listo, marcá "En preparación" y aparece como próximo proyecto, sin foto. Lo que dejes vacío no aparece.

Si marcás **Mostrar también en "Proyectos para replicar"**, el proyecto tiene una segunda página con otro estilo: portada con un render y datos de impresión, video con los pasos de armado, fotos en una fila, archivos y ajustes recomendados. Mientras falte el enlace del modelo en MakerWorld, la página avisa que se está preparando y lleva a tu perfil.

**Si algo se rompe:** en GitHub, abrí `proyectos.js` o `contenido.js`, tocá **History** y copiá la versión anterior.

**Enlaces para mandar:** en español, `nauta-obj.github.io`. En inglés, `nauta-obj.github.io/en`: se abre siempre en inglés y la vista previa del chat también. Para llevar directo a un servicio: `nauta-obj.github.io/#chapa-metalica`, `/#impresion-3d` o `/#planos-viejos`. Desde Instagram, `nauta-obj.github.io/#replica` lleva directo a los proyectos para replicar.

## Qué es cada archivo

| Archivo | Qué tiene |
| --- | --- |
| `proyectos.js` | Los proyectos |
| `contenido.js` | Los textos y los datos de contacto |
| `en/` | El enlace en inglés, no hace falta tocarlo |
| `assets/` | Fotos, videos, planos y modelos, una carpeta por proyecto |
| `editar.html` | El editor |
| `index.html`, `estilos.css`, `app.js`, `visor.js`, `vendor/` | El funcionamiento de la web, no hace falta tocarlos |
