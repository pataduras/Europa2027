# Europa 2027

Guía de viaje que funciona en el celular, con y sin internet.

## Probarla en la computadora
Descomprimí la carpeta y hacé doble clic en `index.html`.

## Publicarla en GitHub Pages
1. Creá una cuenta gratis en https://github.com
2. Arriba a la derecha: **+** > **New repository**. Nombre: `europa` (o uno difícil de adivinar). Elegí **Public** y tocá **Create repository**.
3. En la pantalla que aparece, tocá **uploading an existing file**.
4. Abrí la carpeta descomprimida, seleccioná **todo lo que hay adentro** (no la carpeta) y arrastralo a la página. Tienen que verse `index.html` y las carpetas `lib`, `mapas`, `guias`, `iconos`.
5. Tocá **Commit changes** y esperá a que termine.
6. **Settings** > **Pages** (menú de la izquierda). En *Source*: **Deploy from a branch**. En *Branch*: **main** y **/(root)**. **Save**.
7. En uno o dos minutos la dirección aparece arriba en esa misma pantalla: `https://TU-USUARIO.github.io/europa/`

## Dejarla lista para usar sin internet
Hacelo en cada celular, con wifi, antes de viajar:
1. Abrí la dirección en Chrome (Android) o Safari (iPhone).
2. Agregala a la pantalla de inicio: Chrome, menú ⋮ > *Agregar a pantalla principal*. Safari, botón compartir > *Agregar a inicio*.
3. Abrila desde el ícono nuevo, entrá a **Datos** y esperá a que diga «Lista».
4. Probala en modo avión.

En iPhone el paso 2 es importante: Safari puede borrar lo guardado de los sitios que no están en la pantalla de inicio.

## Cambiar algo
| Quiero cambiar | Archivo |
|---|---|
| Horarios, notas, avisos, guías de museos | `viaje.js` |
| Descripción de un lugar o su ubicación | `lugares.js` |
| Colores y tamaños | `estilo.css` |
| Cómo funciona la página | `app.js` |

En GitHub: abrí el archivo, tocá el lápiz, editá y **Commit changes**. Después, en `sw.js`, subí el número de `VERSION` (`europa-2` pasa a `europa-3`, y así cada vez): eso avisa a los celulares que bajen la versión nueva. Se ve al cerrar y volver a abrir la página con internet.

`rutas.js` y `mapas.js` son cálculos: no hace falta tocarlos. Si agregás un tramo `["pie"]` nuevo, tiene que existir en `rutas.js`; si no, usá `["tte", minutos, "A pie"]`.

## Privacidad
La página es pública para quien tenga la dirección. No agregues números de pasaporte, códigos de reserva ni pasajes.

Mapas © colaboradores de OpenStreetMap (ODbL). Leaflet (BSD-2). Tipografía Overpass (OFL).
