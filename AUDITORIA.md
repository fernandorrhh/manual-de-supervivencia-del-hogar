# Auditoría móvil — propuesta/auditoria-movil

Mejora de la experiencia en móvil sin cambiar el contenido técnico, salvo el
punto 19. Decisiones generales: se conserva el diseño
y las interacciones existentes; la tipografía única es **Nunito** si el
dispositivo la tiene y, si no, la pila redondeada del sistema
(`ui-rounded`, system-ui…), sin fuente descargada (ver «Adaptación de
publicación» al final); la paleta única es la de la app (carbón
`#363636`, frambuesa `#e7133f`, rosa `#ff83a5`, grises).

## A. Navegación móvil

1. **Hecho.** En ≤880 px la barra inferior gana un botón «Más» que abre un
   panel con «Tu caja», «Lavadora completa» y «Urgencias». En escritorio
   siguen los botones laterales de siempre.
2. **Hecho.** La categoría «Lavadora» filtra las tarjetas y además lleva a
   `#washerSection`, la guía completa.
3. **Hecho.** Acceso fijo «Urgencia» en la barra inferior que lleva a la
   tarjeta de urgencias (`#urgentSection`). Se eligió esto frente a mover la
   tarjeta o plegar la dedicatoria porque la dedicatoria es parte del regalo
   y la urgencia debe estar a un toque desde cualquier punto de la página.
4. **Hecho.** Todo «112» visible es `<a href="tel:112">`: tarjeta de
   urgencias, avisos y «para y pide ayuda» de las guías (vía `link112()` al
   pintar), y páginas de tema (seguridad, emergencias y páginas de grupo).
   El 112 del texto alternativo de una ilustración no es visible y no se enlaza.
5. **Hecho.** `manifest.webmanifest` (name, short_name, lang es, display
   standalone, theme_color, icono), `sw.js` que precachea las 23 páginas,
   `styles.css`, `app.js`, el manifiesto, el icono y los 19 SVG de
   `img/` (49 recursos), con estrategia cache-first y revalidación en segundo
   plano. Icono nuevo `icon.svg` enlazado en todas las páginas. Sin Google
   Fonts ni fuente descargada: pila tipográfica del sistema, así que el
   manual no depende de red para el texto.
6. **Hecho.** El `<details class="lateral">` nace cerrado; `app.js` lo abre
   solo en ≥960 px y lo mantiene sincronizado al girar/redimensionar. El
   resumen pasa a llamarse «Temas» y cada página gana un enlace «Siguiente
   tema» al final, según el orden del índice.

## B. Uso de la guía

7. **Hecho.** «Siguiente» y «Anterior» llevan la vista a la tarjeta del paso
   (`scrollIntoView({block:"start"})`) y la botonera queda pegajosa sobre la
   barra inferior en móvil.
8. **Hecho.** Fuera `aria-live` de `#guide`; queda solo en el contador
   «Paso X de Y» y en el mensaje de resultados de búsqueda.
9. **Hecho.** Al abrir una guía en móvil el foco va al `h2` de la guía
   (`tabindex="-1"`, sin salto de scroll).
10. **Hecho.** «agua», «colgar» y «luz» son botones que lanzan la búsqueda.
    La búsqueda incluye título, descripción, palabras clave, introducción,
    aviso, necesidades, **pasos**, «si no funciona» y «para y pide ayuda».
11. **Hecho.** Cada pieza de la caja tiene `id` (`kit-metro`,
    `kit-linterna-y-pilas`, …) y las necesidades marcadas «de tu caja»
    enlazan a su ancla cuando hay correspondencia clara. Al tocar el enlace
    en móvil se cierra la vista de guía para que la caja sea visible.
12. **Hecho.** Botón «Volver a la lista» también al final de cada guía.
13. **Hecho.** Etiquetas de la barra a 12,5 px; títulos de tarjeta a 17 px
    (16 px en ≤380 px) y descripción a 14 px. Contraste comprobado por
    cálculo: frambuesa sobre blanco 4,6:1; carbón sobre rosa 5,2:1; texto
    atenuado sobre superficie 5,8:1; en oscuro, rosa sobre fondo 7,3:1 y
    texto atenuado sobre superficie 7,5:1. Todo ≥ 4,5:1.
14. **Hecho.** `.tile:hover` y los hover de la barra van dentro de
    `@media (hover: hover)`; en páginas de tema, `@media (hover: none)`
    neutraliza fondos y sombras pegajosas.
15. **Hecho.** Safe areas en barra inferior, panel «Más», padding principal
    en móvil, cabecera y pie de las páginas de tema. Además:
    `overscroll-behavior-y: none`, alturas con `100dvh`, inputs y selectores
    a ≥16 px para evitar el zoom automático.

## C. Consistencia y código

16. **Hecho.** Una sola hoja: el CSS inline de `index.html` se movió a
    `styles.css` bajo `body.app-page` (anidamiento CSS, soportado por los
    navegadores actuales). Una tipografía (Nunito/pila redondeada del
    sistema) y una paleta (la de la
    app) en app y temas. Las páginas de tema ganan modo oscuro, que no
    tenían. No se cambió ningún texto.
17. **Hecho.** Confirmado con `grep`: ningún HTML contiene el formulario
    `#buscar` que buscaba `script.js`; era código muerto. En la rama local
    se eliminó; en la publicación queda como archivo inerte comentado
    (ver «Adaptación de publicación»). Las
    páginas cargan `app.js` (índice + service worker). Los bloques iFixit se
    mantienen pero marcados con `<!-- REVISAR -->` a la espera de que el
    autor confirme si los enlaces externos se quedan.
18. **Revisado, sin borrar nada.** La lavadora aparece en tres sitios con
    alcances distintos:
    - `index.html` (`#washerSection`): la versión completa y práctica —
      selector de colada, antes de cargar, cajetín, manchas, pelo de los
      gatos, delicada, tender y mantenimiento. Es la única con selector.
    - `tema-08-lavadora.html`: versión breve de lectura — tabla de
      temperaturas, vaqueros con vinagre, ciclo vacío a 60 °C con vinagre o
      bicarbonato, filtro y goma. No menciona selector, cajetín, manchas ni
      pelo de gatos.
    - `cocina-ropa-limpieza.html` (sección `#s8`): copia literal del texto de
      `tema-08-lavadora.html`, dentro de la página de grupo.
    Diferencias a decidir por el autor: la tabla de temperaturas de los temas
    (blancas a 60 °C o más) es más tajante que el selector de la app
    (40–60 °C según etiqueta); el vinagre en el compartimento del suavizante
    y el ciclo con vinagre/bicarbonato solo están en los temas, no en la app.
    Pendiente: unificar criterio o dejar la app como referencia y los temas
    como resumen.

## D. Contenido y seguridad

19. **Hecho.** En la tarjeta de olor a gas: «si puedes hacerlo sin riesgo,
    cierra la llave de corte del gas» antes de salir y llamar al 112.
20. **Anotado.** No se ha cambiado ningún nombre de persona ni de mascota.
    **El repositorio es público** y contiene nombres propios y la
    dedicatoria en `index.html` y `dedicatoria.html`. Queda para el autor
    decidir si lo hace privado o lo deja así; esta rama no cambia la
    visibilidad.

## Corrección de navegación tras probarlo en el móvil

El autor probó la primera propuesta en el móvil y la corrigió: incómoda de
navegar, el aviso de urgencia ocupaba casi toda la pantalla desde cualquier
botón y la página parecía una landing que no termina nunca. Referencia
dada: otra herramienta suya con cabecera breve, tarjetas grandes, barra
inferior flotante con pocos destinos y «Más» como hoja inferior con filas
grandes icono + título + descripción. Ajustes aplicados en el commit
«Navegación móvil tipo app: 5 destinos, hoja Más y urgencia compacta»:

- **Barra inferior de 5 destinos** (antes 7 apretados): Inicio, Buscar,
  Urgencia (círculo central destacado), Caja y Más. En escritorio no cambia
  nada: sigue la barra lateral con las categorías.
- **Vistas, no landing:** en móvil se ve una sección cada vez
  (`data-view`: inicio / caja / lavadora / urgencia / guía). Inicio es
  cabecera breve (sin dedicatoria, que sigue en escritorio), buscador,
  aviso de urgencia compacto, chips de tema y tarjetas.
- **Urgencia compacta:** en inicio es una fila de 64 px («Si es urgente,
  esto primero»); el contenido completo solo se ve al entrar en la vista
  de urgencia, con los 112 tocables.
- **«Más» como hoja inferior** (bottom sheet) con fondo oscurecido y 6
  filas grandes (72 px): Colgar y fijar, Luz y calor, Agua, Lavadora,
  Tu caja y Urgencias, cada una con icono, título y descripción. Se cierra
  tocando fuera, con Escape o al elegir destino.
- Las categorías también están como chips desplazables sobre las tarjetas;
  elegir Lavadora lleva a su vista. Los enlaces «de tu caja» abren la vista
  de la caja en el elemento enlazado.

## Verificación realizada

- **Visual real con Chromium headless** (Playwright 1.66.1, Chromium
  headless shell 161) sirviendo la rama en local, a 360/390/430 px y
  escritorio 1280 px, en claro y oscuro, con capturas de inicio, guía,
  barra inferior, hoja «Más», urgencia, paso a paso, tema y escritorio.
- La primera pasada visual encontró fallos que jsdom no veía, ya
  corregidos: variables de la app en un `:root` anidado que nunca casaba
  (barra y panel blancos sobre blanco en claro), solape de destinos a
  360 px, enlaces `tel:112` de 35 px de ancho, tabla de
  `tema-08-lavadora.html` desbordando a 360 px y botonera pegajosa
  transparente solapada con el texto. La corrección de navegación añadió
  y resolvió: tarjetas desbordando por la derecha (chips sin `min-width:0`
  en la rejilla), marco gris por un `body{padding:0}` anidado que nunca
  casaba, título de urgencia invisible e icono de Agua invisible en la
  hoja «Más».
- Resultado final: sin desborde horizontal del documento y sin errores de
  consola, de página ni de red en ningún ancho ni tema (los únicos
  elementos fuera de pantalla son los chips dentro de su scroll
  horizontal, recortados). Index con 10 tarjetas; guía se abre con foco en
  el título; paso a paso avanza («Paso 1 de 7» → «Paso 2 de 7») con la
  botonera pegajosa sin solapar la barra; búsqueda por pasos («purgador»
  → radiador), sin resultados con botones agua/colgar/luz y «agua» → 7
  tarjetas; hoja «Más» con filas de 72-81 px; vista de urgencia con 2
  enlaces `tel:112` ≥44×44; barra de 5 destinos de 63×60 px a 360 px sin
  solapes; índice de temas cerrado a 360/390/430 px y abierto a 1280 px.
- Las 23 páginas HTML a 390 px en claro y oscuro: sin desborde, sin
  errores e índice cerrado en las de tema. Las casillas de
  `checklist.html` y `extras.html` miden 21×21 px como input, pero su
  objetivo táctil es la fila-etiqueta completa (≥44 px).
- `manifest.webmanifest` válido y servido; service worker registrado y
  activo en local con 51 recursos en caché.
- Contraste calculado ≥ 4,5:1 en claro y oscuro (punto 13); tap targets
  medidos en navegador ≥44×44 en index y temas.

## Pendiente

- Decisión del autor sobre los enlaces iFixit (punto 17), la duplicidad de
  la lavadora (punto 18) y la visibilidad pública del repo (punto 20).
- Nada de publicación: la rama se subió y fusionó a `main` el 26 de
  diciembre de 2026 a petición del autor.

## Adaptación de publicación (26 de diciembre de 2026)

La rama local llevaba dos cosas que la vía de publicación disponible
(snapshot de texto UTF-8 del conector de GitHub, sin credenciales de
`git push`) no admite: la fuente binaria `fonts/Nunito-Variable.ttf` y el
borrado de `script.js`. Para publicar sin perder la experiencia aprobada
en capturas se adaptó solo eso:

- Tipografía: fuera el `@font-face` y el TTF; pila
  `"Nunito", ui-rounded, "SF Pro Rounded", system-ui, …`. En dispositivos
  con Nunito se ve igual; en el resto, la redondeada del sistema.
  `sw.js` ya no precachea la fuente (49 recursos) y la caché pasa a
  `manual-hogar-v2` para que nadie se quede con la versión anterior.
- `script.js` queda como archivo inerte con un comentario que explica que
  era código muerto; ninguna página lo carga. Puede borrarse en una
  limpieza posterior sin efecto.
- El resto del contenido es el de la rama `propuesta/auditoria-movil`
  (8 commits locales; el parche completo quedó en
  `propuesta.patch` fuera del repo).

## Iteración «de un vistazo» (26 de diciembre de 2026)

Tras probar la versión publicada, el autor pidió que se pudiera manejar
de un vistazo rápido, sin bajar mucho. Cambios solo de presentación
móvil (sin tocar textos técnicos ni nombres):

- Inicio como panel compacto: saludo y firma en una línea, buscador de
  48 px, urgencia en una fila de 54 px, título con conteo («10 guías»),
  chips de categoría y rejilla de 2 columnas con tarjetas pequeñas
  horizontales (icono + título corto + categoría; la descripción queda
  en la etiqueta accesible y dentro de cada guía). Fuera las tarjetas
  de 156 px con descripción.
- Guía: botón de volver compacto, título e introducción primero,
  «Qué necesitas» en pastillas densas, selector «Todos los pasos /
  Paso a paso» en una fila, pasos densos y diagrama después de los
  pasos en vez de antes.
- Caja en rejilla compacta de 2 columnas; lavadora con selector de
  colada en 3 columnas y bloques densos; urgencia con las tres
  acciones en una pantalla.
- Páginas de tema en móvil: sin ilustración decorativa vacía, título y
  contenido esencial primero, tipografía y márgenes compactos.
- Caché del service worker a `manual-hogar-v3`.

Medido en Chromium headless (360×740, 390×844, 430×932, claro y
oscuro): antes, el inicio medía 1.733 px de alto a 390 px con solo
2 guías enteras visibles sin bajar; después mide 857 px con las
**10 guías enteras visibles sin bajar** (a 360 px: 1.793 → 740 px,
también las 10 visibles; a 430 px, 932 px sin scroll). Sin desborde
horizontal, sin errores de consola y con objetivos táctiles ≥44 px.

## Iteración «hacer ya» de la auditoría UX (26 de diciembre de 2026)

Aplicado solo el bloque «hacer ya» (B1.1–B1.8) del informe UX/UI.
Sin guías nuevas del top 10 ni bloque «siguiente/ideas»:

- **Búsqueda por palabras** con muletillas ignoradas, sinónimos
  coloquiales por guía (sección E del informe), raíces simples y
  tolerancia a erratas de una letra; orden por relevancia
  (título > palabras clave > descripción > pasos) y resultados con
  etiqueta Guía / Tema / Urgencia / Caja. Indexa también los temas,
  las piezas de la caja y los tres casos de urgencia. Verificado:
  «no hay luz», «grifo gotea», «colgar cuadro», «lavadora huele»,
  «se me ha atascado el fregadero», «quiero colgar un espejo»,
  «purjador» y «gas» (urgencia de gas primero) aciertan; «gotea»
  devuelve 2 resultados y «cal» 2, sin inundar.
- **Botón atrás dentro del manual**: historial por vista/guía/hoja
  «Más» con `pushState`/`popstate` y hash (`#guia=…`, `#vista=…`,
  `#mas`, `#inicio`); atrás desde una guía vuelve a la lista, desde
  la hoja la cierra y desde averías vuelve a la vista Lavadora.
- **Temas conectados**: grupo «Más temas del manual» en la hoja
  «Más» (13 temas + checklist, Versalles y dedicatoria) y botón
  «Temas» en la barra lateral de escritorio. Fuera los placeholders
  «Aquí irá…» de los temas y extras conectados.
- **Coherencia segura**: purgar con el radiador templado y la
  calefacción apagada también en el tema 04 (manda la guía);
  cambiar un enchufe deja de explicarse como arreglo casero en el
  tema 03: diagnóstico seguro y avisar a la propiedad/electricista,
  y fuera su enlace iFixit en esa página. El resto de enlaces
  iFixit sigue marcado `<!-- REVISAR -->`, a decisión del autor.
- **Lavadora con doble puerta** arriba: «Poner una colada» /
  «Algo va mal: no desagua, huele o no centrifuga», sin bajar
  miles de píxeles para llegar a las averías.
- **Sin resultados con salida**: mensaje que nombra el filtro
  activo y botón «Ver las 10 guías» que limpia búsqueda y filtro;
  las sugerencias también limpian el filtro.
- **Seguridad arriba en cada guía**: resumen de una línea bajo la
  introducción con enlace al bloque «Para y pide ayuda si…».
- **Calculadora de colgar visible**: justo bajo la introducción y
  el resumen de seguridad, antes de «Qué necesitas» (empieza a
  ~454 px a 390 px, dentro de la primera pantalla).
- **Chips sin recortar**: «Colgar», «Luz», «Agua», «Lavadora»
  caben los cinco a 360/390/430 px con 44 px de alto.
- Caché del service worker a `manual-hogar-v4`.

Verificado en Chromium headless a 360/390/430 px y escritorio
1280 px, claro y oscuro: inicio sigue de un vistazo (10 guías
visibles, 857 px a 390 px), sin desborde horizontal ni errores de
consola, tareas de la simulación repetidas (búsquedas, atrás,
Más → Lavadora → averías, tema desde búsqueda, urgencia de gas)
y service worker activo con la caché v4.
