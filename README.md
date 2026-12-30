# Web de NAUTA

https://nauta-obj.github.io

## Cómo editar la web sin programar

1. Abrí https://nauta-obj.github.io/editar.html
2. Agregá o cambiá proyectos, textos o datos de contacto.
3. Tocá **Vista previa** para ver cómo queda.
4. Tocá **Publicar cambios**. Se descarga `cambios-web.zip`.
5. Extraé el zip, entrá a la carpeta y arrastrá todo su contenido a [la página de subida de GitHub](https://github.com/nauta-obj/nauta-obj.github.io/upload/main).
6. Tocá **Commit changes**. En unos minutos se ve en la web (si no, recargá con Ctrl + F5).

Para un proyecto alcanza con el nombre y una foto cuadrada. Si todavía no está listo, marcá "En preparación" y aparece como próximo proyecto, sin foto. Lo que dejes vacío no aparece. En **Dónde aparece** elegís si sale en "Últimos trabajos", en "Replicá mis proyectos" o en las dos.

Para un proyecto de impresión 3D, cargá los renders en **Armado paso a paso**: podés elegirlos todos juntos y se ordenan por el nombre del archivo. Los planos técnicos van aparte, en **Planos técnicos**.

**Si algo se rompe:** en GitHub, abrí `proyectos.js` o `contenido.js`, tocá **History** y copiá la versión anterior.

## Qué es cada archivo

| Archivo | Qué tiene |
| --- | --- |
| `proyectos.js` | Los proyectos |
| `contenido.js` | Los textos y los datos de contacto |
| `assets/` | Fotos, videos, planos y modelos, una carpeta por proyecto |
| `editar.html` | El editor |
| `index.html`, `estilos.css`, `app.js`, `visor.js`, `vendor/` | El funcionamiento de la web, no hace falta tocarlos |
