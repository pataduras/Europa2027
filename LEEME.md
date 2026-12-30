# Nueva York 2027

Guía de viaje para el celular, con y sin internet.

## Probarla en la computadora
Descomprimí la carpeta y hacé doble clic en `index.html`.

## Publicarla en GitHub Pages
1. Entrá a https://github.com con la cuenta `pataduras`.
2. **+** > **New repository**. Nombre: `NuevaYork2027`. Elegí **Public** y **Create repository**.
3. Tocá **uploading an existing file**.
4. **Entrá a la carpeta `nueva-york`** y seleccioná todo lo que hay adentro (no la carpeta). Arrastralo a la página. Tiene que verse `index.html` suelto, junto a las carpetas `lib`, `mapas` e `iconos`.
5. **Commit changes**.
6. **Settings** > **Pages**. *Source*: **Deploy from a branch**. *Branch*: **main** y **/(root)**. **Save**.
7. En uno o dos minutos queda en `https://pataduras.github.io/NuevaYork2027/`

## Dejarla lista sin internet
En cada celular, con wifi, antes de viajar:
1. Abrí la dirección en Chrome (Android) o Safari (iPhone).
2. Agregala a la pantalla de inicio.
3. Abrila desde el ícono, entrá a **Datos** y esperá a que diga «Lista».
4. Probala en modo avión.

## Cambiar algo
| Quiero cambiar | Archivo |
|---|---|
| Horarios, notas, avisos, subtes | `viaje.js` |
| Descripción de un lugar | `lugares.js` |
| Textos de Moverse y Datos | `ayuda.js` |
| Colores y tamaños | `estilo.css` |

Después de cada cambio, en `sw.js` subí el número de `VERSION` (`nyc-3` pasa a `nyc-4`): así los celulares bajan lo nuevo.

Para sacar una parada, borrá su línea `{h:"...",l:"..."}` en `viaje.js`. Si la parada siguiente dice `ir:["pie"]`, agregale `de:"lugar"` con el nombre de una parada que ya tenga ese tramo en `rutas.js`, o cambialo por `ir:["sub",0,[...]]`. Ante la duda, dejala y marcala con `op:1` (opcional).
