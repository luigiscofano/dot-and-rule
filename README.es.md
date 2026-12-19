**[Jugar en el móvil](https://luigiscofano.github.io/dot-and-rule/)** · **[Jugar en el ordenador](https://luigiscofano.github.io/dot-and-rule/)**

Juega en el navegador sin iniciar sesión. En iPhone, abre Safari; para instalar, pulsa Compartir → Añadir a pantalla de inicio.

<p align="center"><img src="assets/wordmark.svg" width="350" alt="Dot and Rule."></p>

[English](README.md) · [Português brasileiro](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md)

# Dot & Rule.

Colección editorial de lógica visual, deducción y reconocimiento de patrones. **Luigi Scofano de Araujo.**

[![Tandem · Capturas reales](docs/galeria/jogos/28-desktop-light.webp)](docs/galeria/jogos/28-desktop-light.webp)

La referencia aprobada contiene 145 tableros. La aplicación vincula 29 motores a diez tableros de campaña por juego y cuatro niveles con semilla (Fácil, Medio, Difícil y Muy difícil; [cómo se verifica la dificultad](docs/engenharia/dificuldade-muito-dificil.md)). Un tablero jugable aún puede estar en evaluación de dificultad.

Las nuevas partidas Muy difícil se comparan con el nivel 10 de cada juego por tamaño y por complejidad de sus pistas o recorridos.

El repositorio no está desplegado públicamente.

[Juega en local](#play) · [Colección de juegos](#games) · [Libros](#books) · [Guías y verificación](#verification)

<a id="play"></a>
## Juega en local

Ejecuta el comando desde un clon y abre la dirección local. En Windows, usa `py` en lugar de `python3`. Puedes comenzar sin cuenta, configuración ni datos personales.

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

[http://127.0.0.1:8765/](http://127.0.0.1:8765/)

<details>
<summary>Interfaz, idiomas, instalación y temas</summary>

El progreso queda en el navegador. En localhost o HTTPS, usa la opción de instalación donde esté disponible; en Safari para iPhone, Compartir → Añadir a pantalla de inicio. Completa la primera visita para jugar sin conexión.

El inglés es el idioma inicial; también hay portugués brasileño, español y francés. La marca y los nombres de juegos no cambian. Los temas claro y oscuro tienen paletas distintas. La navegación y las etiquetas no dependen de un idioma o del color.

La aplicación abre en el menú, no en un tablero. Elige un estilo o mira todos los juegos y selecciona uno. El botón Menú vuelve al catálogo sin perder tu progreso. La apertura respeta la preferencia de movimiento reducido. El logotipo completo permanece visible un instante antes de dar paso al menú.

El modo libre es el predeterminado. Activa Modo asistido dentro del juego para bloquear una jugada que impida resolver el tablero, sin revelar la solución. Si la comprobación no es concluyente, el juego lo indica. Pista, Deshacer y Rehacer siguen siendo controles independientes.

[Modo sin conexión](docs/engenharia/pwa.md)

Usa Volver al menú para cambiar de juego. El nivel aleatorio está junto al selector de campaña. Al ganar, una animación breve da paso a las flechas del nivel anterior y siguiente.

En la campaña, un contorno continuo indica una victoria sin modo asistido, un contorno punteado indica que se utilizó y las victorias antiguas sin modo registrado muestran solo una marca de verificación. El estado de finalización queda en el botón del nivel, sin una leyenda aparte en el juego.

</details>

<a id="games"></a>
## Colección de juegos

<details>
<summary>01 · Mirror Line</summary>

**Posición. Simetría perpendicular**

**Reglas y objetivo:** Marca el reflejo de cada punto impreso al otro lado del eje rojo.

**Símbolos y pistas:** Eje rojo: espejo; puntos oscuros: fuente impresa; puntos nuevos: reflejo.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Toca una casilla para marcarla. El punto impreso y su reflejo deben estar a la misma distancia del eje. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Traza una perpendicular al eje. Cuenta la misma distancia al otro lado; no gires el patrón.

**Error común:** No gires toda la figura; solo cambia de lado la distancia perpendicular al eje.

**Estrategia avanzada:** En un eje diagonal, un punto reflejado puede cambiar de fila y columna. Compara las distancias perpendiculares y comprueba primero los puntos más cercanos al eje.

**Progresión:** Pasar de un eje recto a uno diagonal elimina el atajo de comparar solo por columnas.

[![Diagrama independiente de práctica: Mirror Line](docs/edition/01-mirror-line/practice.png)](docs/edition/01-mirror-line/practice.png)

<a href="docs/galeria/jogos/01-desktop-light.webp"><img src="docs/galeria/jogos/01-desktop-light.webp" width="225" alt="Mirror Line · Capturas reales"></a>
<a href="docs/galeria/jogos/01-mobile-dark.webp"><img src="docs/galeria/jogos/01-mobile-dark.webp" width="225" alt="Mirror Line · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | puntos originales | |
|---|---|---:|---|
| 01 | 4 × 4 | 3 | Referencia |
| 02 | 4 × 4 | 4 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 5 × 5 | 7 | Referencia |
| 06 | 6 × 6 | 9 | Tablero con semilla |
| 07 | 6 × 6 | 11 | Referencia |
| 08 | 7 × 7 | 11 | Tablero con semilla |
| 09 | 7 × 7 | 15 | Referencia |
| 10 | 8 × 8 | 16 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | puntos originales | |
|---|---|---:|---|
| Fácil | 4 × 4 | 4 |  |
| Medio | 6 × 6 | 9 |  |
| Difícil | 8 × 8 | 16 |  |

[Manual PDF](docs/edition/01-mirror-line/manual.pdf) · [README](docs/edition/01-mirror-line/README.md) · [Código](src/logic/prints.mjs)

</details>

<details>
<summary>02 · Blackout</summary>

**Posición. Comparación y cancelación**

**Reglas y objetivo:** Marca las casillas con un punto en solo una de las dos impresiones. Los puntos que coinciden se anulan.

**Símbolos y pistas:** Láminas superiores: entradas; lámina inferior: casillas donde difieren.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Compara las impresiones fila por fila y toca las casillas que difieren en la cuadrícula inferior. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Compara la misma posición en ambas hojas. La tinta en las dos se anula; solo una diferencia deja marca.

**Error común:** Un punto en ambas láminas deja vacía la casilla correspondiente.

**Estrategia avanzada:** Si las impresiones son casi idénticas, revisa una franja horizontal a la vez. Cuenta las marcas de la franja solo después de cancelar por pares las coincidencias.

**Progresión:** Impresiones mayores y más coincidencias dificultan distinguir diferencias de un vistazo.

[![Diagrama independiente de práctica: Blackout](docs/edition/02-blackout/practice.png)](docs/edition/02-blackout/practice.png)

<a href="docs/galeria/jogos/02-desktop-light.webp"><img src="docs/galeria/jogos/02-desktop-light.webp" width="225" alt="Blackout · Capturas reales"></a>
<a href="docs/galeria/jogos/02-mobile-dark.webp"><img src="docs/galeria/jogos/02-mobile-dark.webp" width="225" alt="Blackout · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | marcas coincidentes | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 2 | Tablero con semilla |
| 03 | 4 × 4 | 4 | Referencia |
| 04 | 4 × 4 | 4 | Tablero con semilla |
| 05 | 5 × 5 | 7 | Referencia |
| 06 | 6 × 6 | 9 | Tablero con semilla |
| 07 | 6 × 6 | 11 | Referencia |
| 08 | 6 × 6 | 11 | Tablero con semilla |
| 09 | 7 × 7 | 14 | Referencia |
| 10 | 8 × 8 | 23 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | marcas coincidentes | |
|---|---|---:|---|
| Fácil | 4 × 4 | 4 |  |
| Medio | 6 × 6 | 11 |  |
| Difícil | 8 × 8 | 25 |  |

[Manual PDF](docs/edition/02-blackout/manual.pdf) · [README](docs/edition/02-blackout/README.md) · [Código](src/logic/prints.mjs)

</details>

<details>
<summary>03 · Ripple</summary>

**Posición. Distancia y exclusión**

**Reglas y objetivo:** Encuentra los puntos ocultos. Cada pista indica la distancia al punto más cercano; cuenta pasos por los lados, incluso sobre pistas.

**Símbolos y pistas:** Números: distancias al punto más cercano; cruces: casillas imposibles; contador: puntos hallados.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Un punto no puede estar más cerca de una pista que la distancia indicada. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Cuenta la distancia por filas y columnas, no en diagonal. Compara las posiciones posibles más cercanas a cada pista numérica.

**Error común:** Una pista no es una pared ni una casilla donde marcar un punto oculto.

**Estrategia avanzada:** Una pista alta descarta todas las casillas más cercanas que su número. Cruza estas zonas prohibidas antes de buscar un punto que satisfaga dos pistas al mismo tiempo.

**Progresión:** Las franjas de distancia superpuestas obligan a combinar deducciones de varias pistas.

[![Diagrama independiente de práctica: Ripple](docs/edition/03-ripple/practice.png)](docs/edition/03-ripple/practice.png)

<a href="docs/galeria/jogos/03-desktop-light.webp"><img src="docs/galeria/jogos/03-desktop-light.webp" width="225" alt="Ripple · Capturas reales"></a>
<a href="docs/galeria/jogos/03-mobile-dark.webp"><img src="docs/galeria/jogos/03-mobile-dark.webp" width="225" alt="Ripple · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | puntos ocultos | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 3 | Referencia |
| 04 | 5 × 5 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 4 | Referencia |
| 06 | 5 × 5 | 4 | Tablero con semilla |
| 07 | 6 × 6 | 4 | Referencia |
| 08 | 6 × 6 | 4 | Tablero con semilla |
| 09 | 6 × 6 | 5 | Referencia |
| 10 | 6 × 6 | 5 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | puntos ocultos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Medio | 5 × 5 | 4 |  |
| Difícil | 6 × 6 | 6 |  |

[Manual PDF](docs/edition/03-ripple/manual.pdf) · [README](docs/edition/03-ripple/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>04 · Rigid Line</summary>

**Posición. Cruza restricciones en dos direcciones**

**Reglas y objetivo:** Marca un punto por columna. Las pistas de arriba indican el desnivel entre columnas vecinas. Las de la izquierda cuentan puntos por fila. Evita las rayas.

**Símbolos y pistas:** Arriba: diferencias absolutas de altura; izquierda: totales por fila; rayas: casillas prohibidas.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Empieza por las columnas con menos casillas libres. Los puntos de columnas vecinas se unen automáticamente. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Un desnivel de cero deja ambos puntos en la misma fila. Si no es cero, considera subir o bajar antes de marcar.

**Error común:** Un desnivel de dos permite subir o bajar dos filas, no añadir dos marcas.

**Estrategia avanzada:** Cuando varias columnas vecinas comparten altura, trátalas como una sola decisión. El tramo entero debe caber en el total de una fila, y una casilla rayada excluye esa altura para todo el grupo.

**Progresión:** Los tableros más anchos permiten que totales alejados restrinjan decisiones iniciales.

[![Diagrama independiente de práctica: Rigid Line](docs/edition/04-rigid-line/practice.png)](docs/edition/04-rigid-line/practice.png)

<a href="docs/galeria/jogos/04-desktop-light.webp"><img src="docs/galeria/jogos/04-desktop-light.webp" width="225" alt="Rigid Line · Capturas reales"></a>
<a href="docs/galeria/jogos/04-mobile-dark.webp"><img src="docs/galeria/jogos/04-mobile-dark.webp" width="225" alt="Rigid Line · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | desniveles | |
|---|---|---:|---|
| 01 | 4 × 3 | 3 | Referencia |
| 02 | 5 × 3 | 4 | Tablero con semilla |
| 03 | 5 × 4 | 4 | Referencia |
| 04 | 6 × 5 | 3 | Tablero con semilla |
| 05 | 6 × 5 | 5 | Referencia |
| 06 | 7 × 5 | 5 | Tablero con semilla |
| 07 | 7 × 5 | 6 | Referencia |
| 08 | 7 × 6 | 6 | Tablero con semilla |
| 09 | 7 × 6 | 6 | Referencia |
| 10 | 8 × 6 | 6 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | desniveles | |
|---|---|---:|---|
| Fácil | 4 × 3 | 1 |  |
| Medio | 6 × 5 | 4 |  |
| Difícil | 8 × 6 | 7 |  |

[Manual PDF](docs/edition/04-rigid-line/manual.pdf) · [README](docs/edition/04-rigid-line/README.md) · [Código](src/logic/rigid-line.mjs)

</details>

<details>
<summary>05 · Beacon Run</summary>

**Líneas. Sigue ruta y contactos laterales**

**Reglas y objetivo:** Une el círculo al cuadrado por casillas vecinas de lado. No repitas casillas ni pises los números. Cada número cuenta sus vecinas laterales en la ruta, incluidos los extremos.

**Símbolos y pistas:** Círculo: salida; cuadrado: llegada; números: contactos ortogonales con la ruta.

**Controles:** Toca la siguiente casilla junto al extremo. Las pistas subrayadas ya tienen suficientes vecinas. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Cuenta los contactos de la ruta con cada pista al avanzar. Deja espacio para las pistas a las que aún no llegas.

**Error común:** No pises un faro y cuenta también los dos extremos de la ruta.

**Estrategia avanzada:** Si un faro ya tiene suficientes contactos, un desvío no puede volver a tocarlo. Antes de pasar por una salida estrecha, comprueba cuántos contactos disponibles le quedan a un faro incompleto.

**Progresión:** Las fases posteriores permiten desvíos que consumen un contacto necesario para otro faro.

[![Diagrama independiente de práctica: Beacon Run](docs/edition/05-beacon-run/practice.png)](docs/edition/05-beacon-run/practice.png)

<a href="docs/galeria/jogos/05-desktop-light.webp"><img src="docs/galeria/jogos/05-desktop-light.webp" width="225" alt="Beacon Run · Capturas reales"></a>
<a href="docs/galeria/jogos/05-mobile-dark.webp"><img src="docs/galeria/jogos/05-mobile-dark.webp" width="225" alt="Beacon Run · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| 01 | 4 × 3 | 7 | Referencia |
| 02 | 4 × 4 | 8 | Tablero con semilla |
| 03 | 4 × 4 | 8 | Referencia |
| 04 | 4 × 5 | 13 | Tablero con semilla |
| 05 | 5 × 5 | 16 | Referencia |
| 06 | 5 × 5 | 18 | Tablero con semilla |
| 07 | 5 × 5 | 18 | Referencia |
| 08 | 5 × 6 | 21 | Tablero con semilla |
| 09 | 6 × 6 | 22 | Referencia |
| 10 | 6 × 6 | 22 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| Fácil | 4 × 4 | 8 |  |
| Medio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 22 |  |

[Manual PDF](docs/edition/05-beacon-run/manual.pdf) · [README](docs/edition/05-beacon-run/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>06 · Inflow</summary>

**Líneas. Sigue distancias en un grafo dirigido**

**Reglas y objetivo:** Orienta todos los nodos hacia el cero por los canales. Cada número indica la distancia exacta en aristas hasta el cero.

**Símbolos y pistas:** Cero: único destino; canales: aristas permitidas; flechas: sentido; números: distancias exactas.

**Controles:** Toca un nodo para recorrer sus canales en sentido horario o selecciona dos nodos vecinos para unirlos. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Resuelve primero la ruta de los nodos cercanos al cero. Si dos rutas se unen, comparten todas las aristas restantes.

**Error común:** Llegar al cero es necesario, pero no cumple la pista cuatro si la ruta usa tres o cinco aristas.

**Estrategia avanzada:** En un cruce, razona hacia atrás desde el cero. Cuando dos rutas se unen, la distancia restante coincide; una dirección que contradiga cualquiera de las pistas no sirve.

**Progresión:** Más cruces acoplan longitudes de rutas que parecían independientes.

[![Diagrama independiente de práctica: Inflow](docs/edition/06-inflow/practice.png)](docs/edition/06-inflow/practice.png)

<a href="docs/galeria/jogos/06-desktop-light.webp"><img src="docs/galeria/jogos/06-desktop-light.webp" width="225" alt="Inflow · Capturas reales"></a>
<a href="docs/galeria/jogos/06-mobile-dark.webp"><img src="docs/galeria/jogos/06-mobile-dark.webp" width="225" alt="Inflow · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | cruces | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 3 × 3 | 4 | Tablero con semilla |
| 03 | 4 × 3 | 7 | Referencia |
| 04 | 4 × 3 | 5 | Tablero con semilla |
| 05 | 4 × 3 | 4 | Referencia |
| 06 | 4 × 4 | 6 | Tablero con semilla |
| 07 | 4 × 4 | 8 | Referencia |
| 08 | 5 × 4 | 14 | Tablero con semilla |
| 09 | 5 × 5 | 14 | Referencia |
| 10 | 6 × 5 | 17 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | cruces | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Medio | 4 × 4 | 6 |  |
| Difícil | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/06-inflow/manual.pdf) · [README](docs/edition/06-inflow/README.md) · [Código](src/logic/inflow.mjs)

</details>

<details>
<summary>07 · Underpass</summary>

**Líneas. Cuenta extremos incidentes y propaga límites**

**Reglas y objetivo:** Llena las casillas vacías con trazos horizontales o verticales. Cada pista cuenta los extremos vecinos que apuntan hacia ella.

**Símbolos y pistas:** Números: totales de extremos; trazos: orientación horizontal o vertical.

**Controles:** Pulsa la misma casilla para alternar: horizontal, vertical y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Un trazo puede tocar dos pistas. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Comprueba qué posiciones vecinas pueden contribuir a la pista. Una orientación que no la toca no cuenta.

**Error común:** Un trazo vecino cuenta solo cuando un extremo apunta hacia la pista.

**Estrategia avanzada:** Cuando dos pistas comparten una elección, comprueba el efecto del trazo en ambos extremos. Si una pista está completa, ninguna vecina libre puede apuntar hacia ella.

**Progresión:** Más vecinos compartidos convierten una decisión en una cadena de restricciones.

[![Diagrama independiente de práctica: Underpass](docs/edition/07-underpass/practice.png)](docs/edition/07-underpass/practice.png)

<a href="docs/galeria/jogos/07-desktop-light.webp"><img src="docs/galeria/jogos/07-desktop-light.webp" width="225" alt="Underpass · Capturas reales"></a>
<a href="docs/galeria/jogos/07-mobile-dark.webp"><img src="docs/galeria/jogos/07-mobile-dark.webp" width="225" alt="Underpass · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | casillas ligadas a varias pistas | |
|---|---|---:|---|
| 01 | 3 × 3 | 4 | Referencia |
| 02 | 3 × 3 | 5 | Tablero con semilla |
| 03 | 4 × 4 | 8 | Referencia |
| 04 | 4 × 4 | 7 | Tablero con semilla |
| 05 | 5 × 5 | 12 | Referencia |
| 06 | 5 × 5 | 11 | Tablero con semilla |
| 07 | 6 × 6 | 18 | Referencia |
| 08 | 7 × 7 | 18 | Tablero con semilla |
| 09 | 7 × 7 | 24 | Referencia |
| 10 | 8 × 8 | 29 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | casillas ligadas a varias pistas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Medio | 5 × 5 | 10 |  |
| Difícil | 6 × 6 | 13 |  |

[Manual PDF](docs/edition/07-underpass/manual.pdf) · [README](docs/edition/07-underpass/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>08 · Cascade</summary>

**Patrones. Deduce una regla local en ambas direcciones**

**Reglas y objetivo:** Cada figura de abajo depende de las dos de arriba. Si son distintas, pon la que falta. Si son iguales, avanza en el ciclo.

**Símbolos y pistas:** Punto, triángulo y cuadrado: ciclo; símbolos fijos: pistas; casillas vacías: valores.

**Controles:** Pulsa la misma casilla para alternar: punto, triángulo, cuadrado y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Las figuras impresas también dan pistas hacia arriba. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Lee los dos padres y la pieza de abajo. Si coinciden, pasa al símbolo siguiente; si no, usa el símbolo que falta.

**Error común:** Las entradas iguales no copian el símbolo: usa el siguiente del ciclo.

**Estrategia avanzada:** Cuando un símbolo inferior está fijado, enumera los pares que lo producen. Cruza esa lista con los pares que permite su vecino antes de adivinar un símbolo superior.

**Progresión:** Las filas superiores poco llenas invitan a deducir desde las pistas inferiores.

[![Diagrama independiente de práctica: Cascade](docs/edition/08-cascade/practice.png)](docs/edition/08-cascade/practice.png)

<a href="docs/galeria/jogos/08-desktop-light.webp"><img src="docs/galeria/jogos/08-desktop-light.webp" width="225" alt="Cascade · Capturas reales"></a>
<a href="docs/galeria/jogos/08-mobile-dark.webp"><img src="docs/galeria/jogos/08-mobile-dark.webp" width="225" alt="Cascade · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 filas | 3 | Referencia |
| 02 | 4 filas | 5 | Tablero con semilla |
| 03 | 4 filas | 6 | Referencia |
| 04 | 4 filas | 6 | Tablero con semilla |
| 05 | 5 filas | 10 | Referencia |
| 06 | 5 filas | 10 | Tablero con semilla |
| 07 | 6 filas | 14 | Referencia |
| 08 | 7 filas | 18 | Tablero con semilla |
| 09 | 7 filas | 20 | Referencia |
| 10 | 8 filas | 28 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 4 filas | 5 |  |
| Medio | 5 filas | 9 |  |
| Difícil | 7 filas | 20 |  |

[Manual PDF](docs/edition/08-cascade/manual.pdf) · [README](docs/edition/08-cascade/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>09 · Offset</summary>

**Posición. Cruza dos permutaciones**

**Reglas y objetivo:** Coloca un punto por fila y columna. A la izquierda, cada pista mide la diferencia de columnas entre dos filas vecinas. Arriba, mide la diferencia de filas entre dos columnas vecinas.

**Símbolos y pistas:** Números a la izquierda: diferencia de columnas entre filas; arriba: diferencia de filas entre columnas; los puntos fijos cuentan.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Los puntos fijos cuentan; compara las diferencias indicadas en ambos ejes. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Aplica por separado las restricciones de filas y columnas. Una casilla válida en su fila puede contradecir su columna.

**Error común:** Una distancia horizontal a la izquierda no indica cuál de los dos puntos queda más a la derecha.

**Estrategia avanzada:** Una diferencia de N−1 usa las dos posiciones extremas del eje. Comprueba qué orientación también satisface las pistas del otro eje; la distancia no señala el sentido.

**Progresión:** Las pistas ausentes y el mayor ancho dejan más opciones por eliminar al cruzar los ejes.

[![Diagrama independiente de práctica: Offset](docs/edition/09-offset/practice.png)](docs/edition/09-offset/practice.png)

<a href="docs/galeria/jogos/09-desktop-light.webp"><img src="docs/galeria/jogos/09-desktop-light.webp" width="225" alt="Offset · Capturas reales"></a>
<a href="docs/galeria/jogos/09-mobile-dark.webp"><img src="docs/galeria/jogos/09-mobile-dark.webp" width="225" alt="Offset · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | distancias ocultas | |
|---|---|---:|---|
| 01 | 3 × 3 | 0 | Referencia |
| 02 | 4 × 4 | 0 | Tablero con semilla |
| 03 | 4 × 4 | 0 | Referencia |
| 04 | 4 × 4 | 1 | Tablero con semilla |
| 05 | 5 × 5 | 0 | Referencia |
| 06 | 5 × 5 | 2 | Tablero con semilla |
| 07 | 6 × 6 | 0 | Referencia |
| 08 | 6 × 6 | 1 | Tablero con semilla |
| 09 | 7 × 7 | 0 | Referencia |
| 10 | 7 × 7 | 3 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | distancias ocultas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 1 |  |
| Medio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/09-offset/manual.pdf) · [README](docs/edition/09-offset/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>10 · Misprint</summary>

**Patrones. Identifica una excepción tras la rotación**

**Reglas y objetivo:** Cada copia girada ganó o perdió un punto. Marca el error en cada una.

**Símbolos y pistas:** Cuatro impresiones giradas; las etiquetas de rotación distinguen las copias; el contorno marca un error.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Alinea las copias o amplía una. Toca el punto sobrante o la casilla vacía. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Alinea las cuatro impresiones antes de comparar posiciones. Distingue el motivo común de una marca aislada de una impresión.

**Error común:** La posición divergente puede estar vacía; no busques solo puntos impresos.

**Estrategia avanzada:** Usa la alineación antes de juzgar un dibujo casi simétrico. La marca que falta también es el error: selecciona su casilla vacía en esa copia, no un punto vecino.

**Progresión:** Más tinta y casi simetrías dificultan la comparación antes de alinear posiciones correspondientes.

[![Diagrama independiente de práctica: Misprint](docs/edition/10-misprint/practice.png)](docs/edition/10-misprint/practice.png)

<a href="docs/galeria/jogos/10-desktop-light.webp"><img src="docs/galeria/jogos/10-desktop-light.webp" width="225" alt="Misprint · Capturas reales"></a>
<a href="docs/galeria/jogos/10-mobile-dark.webp"><img src="docs/galeria/jogos/10-mobile-dark.webp" width="225" alt="Misprint · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | marcas visibles | |
|---|---|---:|---|
| 01 | 2 × 2 | 8 | Referencia |
| 02 | 3 × 3 | 10 | Tablero con semilla |
| 03 | 3 × 3 | 16 | Referencia |
| 04 | 3 × 3 | 20 | Tablero con semilla |
| 05 | 4 × 4 | 28 | Referencia |
| 06 | 5 × 5 | 34 | Tablero con semilla |
| 07 | 5 × 5 | 52 | Referencia |
| 08 | 6 × 6 | 54 | Tablero con semilla |
| 09 | 6 × 6 | 72 | Referencia |
| 10 | 7 × 7 | 64 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | marcas visibles | |
|---|---|---:|---|
| Fácil | 3 × 3 | 14 |  |
| Medio | 5 × 5 | 38 |  |
| Difícil | 7 × 7 | 68 |  |

[Manual PDF](docs/edition/10-misprint/manual.pdf) · [README](docs/edition/10-misprint/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>11 · Skip Turn</summary>

**Líneas. Planifica longitudes alternas sin perder de vista las dos paradas.**

**Reglas y objetivo:** Une el círculo vacío al punto lleno y detente en los dos rombos. Alterna pasos de una y dos casillas, empezando por una. Gira 90° después de cada paso y no reutilices puntos.

**Símbolos y pistas:** Círculo vacío: inicio; punto lleno: llegada; rombos: paradas obligatorias; contorno: extremo actual.

**Controles:** Toca la casilla de destino. Un paso de dos casillas no puede cruzar la ruta anterior ni saltar un rombo o la llegada. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Comprueba la casilla intermedia en cada paso de dos casillas. El paso largo no puede saltar un rombo ni la meta.

**Error común:** Pasar por un rombo en un paso de dos casillas no cuenta como parada; ese salto no se permite.

**Estrategia avanzada:** Retrocede desde cada rombo con ambas longitudes y compara qué llegada deja espacio para el giro siguiente.

**Progresión:** En rutas largas cuesta más conciliar el orden de los rombos con la alternancia de longitudes.

[![Diagrama independiente de práctica: Skip Turn](docs/edition/11-skip-turn/practice.png)](docs/edition/11-skip-turn/practice.png)

<a href="docs/galeria/jogos/11-desktop-light.webp"><img src="docs/galeria/jogos/11-desktop-light.webp" width="225" alt="Skip Turn · Capturas reales"></a>
<a href="docs/galeria/jogos/11-mobile-dark.webp"><img src="docs/galeria/jogos/11-mobile-dark.webp" width="225" alt="Skip Turn · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referencia |
| 02 | 4 × 4 | 5 | Tablero con semilla |
| 03 | 5 × 5 | 8 | Referencia |
| 04 | 5 × 5 | 8 | Tablero con semilla |
| 05 | 5 × 5 | 8 | Referencia |
| 06 | 6 × 6 | 12 | Tablero con semilla |
| 07 | 7 × 7 | 15 | Referencia |
| 08 | 7 × 7 | 16 | Tablero con semilla |
| 09 | 7 × 7 | 19 | Referencia |
| 10 | 8 × 8 | 23 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | pasos de ruta | |
|---|---|---:|---|
| Fácil | 5 × 5 | 5 |  |
| Medio | 6 × 6 | 10 |  |
| Difícil | 7 × 7 | 12 |  |

[Manual PDF](docs/edition/11-skip-turn/manual.pdf) · [README](docs/edition/11-skip-turn/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>12 · Pulse Ring</summary>

**Patrones. Deduce los emisores a partir de las restricciones de envío y recepción.**

**Reglas y objetivo:** Activa cuatro posiciones. Cada una envía un pulso a las dos siguientes en sentido horario y a la opuesta. Alcanza las metas.

**Símbolos y pistas:** Las posiciones encendidas emiten pulsos; las fracciones indican los recibidos respecto a la meta. Las posiciones sin número no tienen meta impresa.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Elige hasta cuatro emisores. La fracción muestra los pulsos recibidos respecto al objetivo. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Un objetivo cero descarta todo interruptor que le envíe un pulso. Cuenta las señales recibidas, no los interruptores vecinos.

**Error común:** La meta no cuenta cualquier emisor cercano; solo las dos posiciones anteriores y la opuesta pueden enviarle pulsos.

**Estrategia avanzada:** Cruza dos metas que comparten un emisor y cuenta cuántas de las cuatro activaciones quedan.

**Progresión:** La dificultad cambia con las metas visibles y el solapamiento de fuentes, no con el tamaño del anillo.

[![Diagrama independiente de práctica: Pulse Ring](docs/edition/12-pulse-ring/practice.png)](docs/edition/12-pulse-ring/practice.png)

<a href="docs/galeria/jogos/12-desktop-light.webp"><img src="docs/galeria/jogos/12-desktop-light.webp" width="225" alt="Pulse Ring · Capturas reales"></a>
<a href="docs/galeria/jogos/12-mobile-dark.webp"><img src="docs/galeria/jogos/12-mobile-dark.webp" width="225" alt="Pulse Ring · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | metas ocultas | |
|---|---|---:|---|
| 01 | 12 posiciones | 0 | Referencia |
| 02 | 12 posiciones | 1 | Tablero con semilla |
| 03 | 12 posiciones | 3 | Referencia |
| 04 | 12 posiciones | 4 | Tablero con semilla |
| 05 | 12 posiciones | 5 | Referencia |
| 06 | 12 posiciones | 5 | Tablero con semilla |
| 07 | 12 posiciones | 6 | Referencia |
| 08 | 12 posiciones | 6 | Tablero con semilla |
| 09 | 12 posiciones | 7 | Referencia |
| 10 | 12 posiciones | 8 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | metas ocultas | |
|---|---|---:|---|
| Fácil | 12 posiciones | 2 |  |
| Medio | 12 posiciones | 5 |  |
| Difícil | 12 posiciones | 6 |  |

[Manual PDF](docs/edition/12-pulse-ring/manual.pdf) · [README](docs/edition/12-pulse-ring/README.md) · [Código](src/logic/rings.mjs)

</details>

<details>
<summary>13 · Seams</summary>

**Líneas. Empareja vecinos conciliando recuentos locales superpuestos.**

**Reglas y objetivo:** Une cada punto con un vecino por un lado. Cada pista cuenta parejas enteras en las cuatro casillas vecinas.

**Símbolos y pistas:** Los puntos son extremos; una línea es una pareja; cada número de cruce corresponde a las cuatro casillas alrededor.

**Controles:** Toca dos vecinos por un lado para unirlos. Vuelve a tocar el primero para cancelar. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** La pista cuenta parejas enteras dentro de sus cuatro casillas, no extremos sueltos. Verifica que la pareja no quite espacio a otra unión necesaria.

**Error común:** Una pareja cuenta solo si ambos extremos están dentro de las cuatro casillas, no si entra uno solo.

**Estrategia avanzada:** Una pareja interna común a ventanas superpuestas consume una unidad en ambas pistas y ocupa los dos extremos.

**Progresión:** Con más extremos y ventanas superpuestas, parejas locales aparentemente válidas compiten por vecinos.

[![Diagrama independiente de práctica: Seams](docs/edition/13-seams/practice.png)](docs/edition/13-seams/practice.png)

<a href="docs/galeria/jogos/13-desktop-light.webp"><img src="docs/galeria/jogos/13-desktop-light.webp" width="225" alt="Seams · Capturas reales"></a>
<a href="docs/galeria/jogos/13-mobile-dark.webp"><img src="docs/galeria/jogos/13-mobile-dark.webp" width="225" alt="Seams · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | pistas en cruces | |
|---|---|---:|---|
| 01 | 3 × 2 | 1 | Referencia |
| 02 | 6 × 2 | 3 | Tablero con semilla |
| 03 | 4 × 3 | 3 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 4 × 4 | 4 | Referencia |
| 06 | 6 × 4 | 8 | Tablero con semilla |
| 07 | 5 × 6 | 6 | Referencia |
| 08 | 6 × 6 | 15 | Tablero con semilla |
| 09 | 6 × 6 | 8 | Referencia |
| 10 | 6 × 6 | 10 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | pistas en cruces | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Medio | 6 × 4 | 7 |  |
| Difícil | 8 × 6 | 14 |  |

[Manual PDF](docs/edition/13-seams/manual.pdf) · [README](docs/edition/13-seams/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>14 · Quarter Turn</summary>

**Patrones. Transforma cuatro piezas y concilia restricciones de todo el mosaico.**

**Reglas y objetivo:** Gira las piezas. Usa cada ángulo una vez y respeta los totales de las filas y columnas completas.

**Símbolos y pistas:** Los puntos giran con su pieza, los botones muestran el ángulo y las cifras subrayadas ya coinciden.

**Controles:** Toca una pieza o su ángulo para girarla 90° a la derecha. Los totales correctos se subrayan. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Sigue las marcas al girar la pieza. Media vuelta son dos cuartos de vuelta; girar no es reflejar.

**Error común:** No cuentes cada pieza aislada: una fila o columna con pista cruza dos piezas.

**Estrategia avanzada:** Si dos ángulos coinciden con un recuento, cruza otra pista o reserva el ángulo que exige otra pieza.

**Progresión:** Menos totales impresos y piezas mayores exigen combinar los totales con el uso único de cada ángulo.

[![Diagrama independiente de práctica: Quarter Turn](docs/edition/14-quarter-turn/practice.png)](docs/edition/14-quarter-turn/practice.png)

<a href="docs/galeria/jogos/14-desktop-light.webp"><img src="docs/galeria/jogos/14-desktop-light.webp" width="225" alt="Quarter Turn · Capturas reales"></a>
<a href="docs/galeria/jogos/14-mobile-dark.webp"><img src="docs/galeria/jogos/14-mobile-dark.webp" width="225" alt="Quarter Turn · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | totales ocultos | |
|---|---|---:|---|
| 01 | 2 × 2 | 0 | Referencia |
| 02 | 3 × 3 | 2 | Tablero con semilla |
| 03 | 3 × 3 | 4 | Referencia |
| 04 | 3 × 3 | 6 | Tablero con semilla |
| 05 | 3 × 3 | 7 | Referencia |
| 06 | 4 × 4 | 4 | Tablero con semilla |
| 07 | 4 × 4 | 12 | Referencia |
| 08 | 5 × 5 | 9 | Tablero con semilla |
| 09 | 5 × 5 | 17 | Referencia |
| 10 | 5 × 5 | 17 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | totales ocultos | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Medio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 14 |  |

[Manual PDF](docs/edition/14-quarter-turn/manual.pdf) · [README](docs/edition/14-quarter-turn/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>15 · Overprint</summary>

**Patrones. Invierte una unión visual separando las marcas necesarias de las alternativas.**

**Reglas y objetivo:** Recupera el original con sus totales. La impresión es la unión del original y su copia girada 90° a la derecha.

**Símbolos y pistas:** Los círculos vacíos de la impresión requieren tinta, los puntos llenos ya se cubrieron y los totales pertenecen al original.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Toca la cuadrícula original; ambas marcas aparecen en la impresión. Un círculo vacío aún necesita tinta. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Una marca imprime en su posición y en su copia rotada. Dos impresiones pueden superponerse sin borrar la tinta.

**Error común:** Dos marcas en la misma casilla impresa cuentan como un punto, no dos.

**Estrategia avanzada:** Rastrea una marca objetivo hasta sus dos orígenes posibles y resuelve el empate con los totales de fila y columna.

**Progresión:** Las impresiones mayores esconden más coincidencias: no basta con cubrir todos los círculos sin respetar los totales originales.

[![Diagrama independiente de práctica: Overprint](docs/edition/15-overprint/practice.png)](docs/edition/15-overprint/practice.png)

<a href="docs/galeria/jogos/15-desktop-light.webp"><img src="docs/galeria/jogos/15-desktop-light.webp" width="225" alt="Overprint · Capturas reales"></a>
<a href="docs/galeria/jogos/15-mobile-dark.webp"><img src="docs/galeria/jogos/15-mobile-dark.webp" width="225" alt="Overprint · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | superposiciones posibles | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referencia |
| 02 | 3 × 3 | 4 | Tablero con semilla |
| 03 | 3 × 3 | 6 | Referencia |
| 04 | 4 × 4 | 9 | Tablero con semilla |
| 05 | 4 × 4 | 10 | Referencia |
| 06 | 5 × 5 | 13 | Tablero con semilla |
| 07 | 5 × 5 | 15 | Referencia |
| 08 | 6 × 6 | 19 | Tablero con semilla |
| 09 | 6 × 6 | 24 | Referencia |
| 10 | 6 × 6 | 27 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | superposiciones posibles | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Medio | 5 × 5 | 16 |  |
| Difícil | 6 × 6 | 17 |  |

[Manual PDF](docs/edition/15-overprint/manual.pdf) · [README](docs/edition/15-overprint/README.md) · [Código](src/logic/rotation-prints.mjs)

</details>

<details>
<summary>16 · Fold</summary>

**Posición. Piensa en distancias reflejadas sin perder el límite de un punto por fila y columna en cada mitad.**

**Reglas y objetivo:** Coloca un punto por fila y columna en cada mitad. Dobla por el eje rojo. Cada pista indica la distancia entre los puntos de su fila tras el pliegue.

**Símbolos y pistas:** Eje rojo: pliegue; número de fila: separación tras plegar; anillo doble en la proyección: puntos superpuestos.

**Controles:** Toca varias veces: marca → × (nota) → vacío. El tablero pequeño refleja las dos mitades mientras juegas. Un anillo doble indica que dos puntos coinciden. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Compara las posiciones correspondientes al doblar. Mide la distancia después de doblar, no con el tablero abierto.

**Error común:** No midas sobre la cuadrícula abierta; cuenta columnas desde el pliegue a cada lado y toma la diferencia.

**Estrategia avanzada:** Conserva los dos desplazamientos de una pista no nula hasta que las columnas ocupadas eliminen uno.

**Progresión:** Al ensancharse las mitades, cada distancia admite más franjas y varias filas compiten por una misma columna.

[![Diagrama independiente de práctica: Fold](docs/edition/16-fold/practice.png)](docs/edition/16-fold/practice.png)

<a href="docs/galeria/jogos/16-desktop-light.webp"><img src="docs/galeria/jogos/16-desktop-light.webp" width="225" alt="Fold · Capturas reales"></a>
<a href="docs/galeria/jogos/16-mobile-dark.webp"><img src="docs/galeria/jogos/16-mobile-dark.webp" width="225" alt="Fold · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | distancias distintas | |
|---|---|---:|---|
| 01 | 6 × 3 | 2 | Referencia |
| 02 | 6 × 3 | 2 | Tablero con semilla |
| 03 | 6 × 3 | 2 | Referencia |
| 04 | 8 × 4 | 2 | Tablero con semilla |
| 05 | 8 × 4 | 3 | Referencia |
| 06 | 8 × 4 | 3 | Tablero con semilla |
| 07 | 10 × 5 | 4 | Referencia |
| 08 | 10 × 5 | 5 | Tablero con semilla |
| 09 | 12 × 6 | 3 | Referencia |
| 10 | 12 × 6 | 5 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | distancias distintas | |
|---|---|---:|---|
| Fácil | 8 × 4 | 2 |  |
| Medio | 10 × 5 | 4 |  |
| Difícil | 12 × 6 | 3 |  |

[Manual PDF](docs/edition/16-fold/manual.pdf) · [README](docs/edition/16-fold/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>17 · Margin</summary>

**Posición. Divide un total entre dos intervalos perpendiculares sin repetir puntos en filas ni columnas.**

**Reglas y objetivo:** Coloca un punto por fila y columna sin tapar pistas. Cada pista suma las casillas estrictamente intermedias hasta el punto de su fila y hasta el de su columna.

**Símbolos y pistas:** Las casillas numeradas son pistas y no admiten puntos; las vacías son jugables.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Una pista no puede contener un punto, pero otras pistas sí cuentan como casillas intermedias. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Identifica el alcance de cada pista antes de contar. Un cero puede descartar varias casillas a la vez.

**Error común:** Excluye los extremos del intervalo, no las otras pistas que queden entre ellos.

**Estrategia avanzada:** Considera las descomposiciones de una pista positiva pequeña y contrástalas con las filas y columnas ocupadas.

**Progresión:** En cuadrículas más anchas, los totales tienen más descomposiciones y se cruzan gracias a la regla de un punto.

[![Diagrama independiente de práctica: Margin](docs/edition/17-margin/practice.png)](docs/edition/17-margin/practice.png)

<a href="docs/galeria/jogos/17-desktop-light.webp"><img src="docs/galeria/jogos/17-desktop-light.webp" width="225" alt="Margin · Capturas reales"></a>
<a href="docs/galeria/jogos/17-mobile-dark.webp"><img src="docs/galeria/jogos/17-mobile-dark.webp" width="225" alt="Margin · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | pistas numeradas | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 5 | Tablero con semilla |
| 03 | 4 × 4 | 2 | Referencia |
| 04 | 5 × 5 | 6 | Tablero con semilla |
| 05 | 5 × 5 | 3 | Referencia |
| 06 | 6 × 6 | 6 | Tablero con semilla |
| 07 | 6 × 6 | 3 | Referencia |
| 08 | 7 × 7 | 10 | Tablero con semilla |
| 09 | 7 × 7 | 5 | Referencia |
| 10 | 8 × 8 | 12 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | pistas numeradas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 7 |  |
| Medio | 5 × 5 | 9 |  |
| Difícil | 7 × 7 | 13 |  |

[Manual PDF](docs/edition/17-margin/manual.pdf) · [README](docs/edition/17-margin/README.md) · [Código](src/logic/placement.mjs)

</details>

<details>
<summary>18 · Reverse</summary>

**Líneas. Anticipa tramos rectos obligatorios y conserva giros que abren salidas útiles.**

**Reglas y objetivo:** Ve de la esquina superior izquierda a la inferior derecha, un paso lateral cada vez. Si los dos últimos círculos son iguales, sigue recto; si no, gira 90°. No vuelvas a una casilla.

**Símbolos y pistas:** Compara el círculo lleno o vacío con el anterior; el contorno marca el extremo de la ruta.

**Controles:** La casilla marcada es el extremo. Compara su círculo con el anterior antes de elegir una dirección. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Compara los dos últimos círculos, no el siguiente. Iguales: sigue recto; distintos: gira en ángulo recto.

**Error común:** Los círculos iguales obligan a continuar en el mismo sentido, no a volver por el mismo eje.

**Estrategia avanzada:** En un giro, sigue mentalmente cada rama por los tramos rectos obligatorios hasta otra decisión o un callejón sin salida.

**Progresión:** En recorridos largos, un giro temprano condiciona una salida lejana tras varios tramos obligatorios.

[![Diagrama independiente de práctica: Reverse](docs/edition/18-reverse/practice.png)](docs/edition/18-reverse/practice.png)

<a href="docs/galeria/jogos/18-desktop-light.webp"><img src="docs/galeria/jogos/18-desktop-light.webp" width="225" alt="Reverse · Capturas reales"></a>
<a href="docs/galeria/jogos/18-mobile-dark.webp"><img src="docs/galeria/jogos/18-mobile-dark.webp" width="225" alt="Reverse · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | giros de ruta | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 5 × 5 | 6 | Tablero con semilla |
| 05 | 5 × 5 | 9 | Referencia |
| 06 | 6 × 6 | 10 | Tablero con semilla |
| 07 | 6 × 6 | 10 | Referencia |
| 08 | 6 × 6 | 12 | Tablero con semilla |
| 09 | 7 × 7 | 12 | Referencia |
| 10 | 8 × 8 | 14 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | giros de ruta | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Medio | 5 × 5 | 5 |  |
| Difícil | 7 × 7 | 7 |  |

[Manual PDF](docs/edition/18-reverse/manual.pdf) · [README](docs/edition/18-reverse/README.md) · [Código](src/logic/trails.mjs)

</details>

<details>
<summary>19 · Core</summary>

**Patrones. Cruza la unicidad en las líneas con sumas que ignoran valores repetidos.**

**Reglas y objetivo:** Usa cada número del 1 al ancho de la cuadrícula una vez por fila y columna. Cada círculo suma solo los números que aparecen una vez en las cuatro casillas de alrededor.

**Símbolos y pistas:** Los dígitos en casillas son entradas, los impresos son fijos y un círculo en un cruce describe las cuatro casillas vecinas.

**Controles:** Pulsa la misma casilla para alternar: 1 hasta el número más alto y luego vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Los números iguales en diagonal no cuentan; dos parejas dan cero. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** En el bloque de cuatro casillas, excluye ambas copias de un número repetido. Comprueba también las filas y columnas completas.

**Error común:** Un número que aparece dos veces aporta cero a la pista, no una copia de su valor.

**Estrategia avanzada:** Cuando un candidato se repite en diagonal, saca ambas apariciones de la suma y comprueba qué deben aportar las otras casillas.

**Progresión:** Más dígitos y bloques superpuestos aumentan las posibilidades de cancelación antes de aplicar la unicidad.

[![Diagrama independiente de práctica: Core](docs/edition/19-core/practice.png)](docs/edition/19-core/practice.png)

<a href="docs/galeria/jogos/19-desktop-light.webp"><img src="docs/galeria/jogos/19-desktop-light.webp" width="225" alt="Core · Capturas reales"></a>
<a href="docs/galeria/jogos/19-mobile-dark.webp"><img src="docs/galeria/jogos/19-mobile-dark.webp" width="225" alt="Core · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | sumas de bloques | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 3 × 3 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 4 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 4 × 4 | 4 | Referencia |
| 06 | 5 × 5 | 6 | Tablero con semilla |
| 07 | 5 × 5 | 7 | Referencia |
| 08 | 5 × 5 | 7 | Tablero con semilla |
| 09 | 5 × 5 | 6 | Referencia |
| 10 | 6 × 6 | 9 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | sumas de bloques | |
|---|---|---:|---|
| Fácil | 3 × 3 | 2 |  |
| Medio | 4 × 4 | 5 |  |
| Difícil | 5 × 5 | 10 |  |

[Manual PDF](docs/edition/19-core/manual.pdf) · [README](docs/edition/19-core/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>20 · Dial</summary>

**Patrones. Combina parejas aritméticas con la geometría de segmentos que no se cruzan.**

**Reglas y objetivo:** Une los números por parejas para obtener las sumas de la lista sin cruzar líneas.

**Símbolos y pistas:** Los números del círculo son extremos, las líneas son parejas y la lista separada da las sumas.

**Controles:** Toca dos posiciones para unirlas. Vuelve a tocar la primera para cancelar. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Resta al objetivo el valor de un extremo para hallar el otro. Comprueba si la cuerda cruzaría otra.

**Error común:** Una suma correcta no basta si el segmento cruza otro o divide los extremos libres en grupos impares.

**Estrategia avanzada:** En cada segmento candidato, cuenta los extremos libres de ambos arcos: los dos deben ser pares antes de comprobar las sumas dentro.

**Progresión:** Con más extremos, más sumas compiten por el mismo número o generan segmentos en el mismo arco.

[![Diagrama independiente de práctica: Dial](docs/edition/20-dial/practice.png)](docs/edition/20-dial/practice.png)

<a href="docs/galeria/jogos/20-desktop-light.webp"><img src="docs/galeria/jogos/20-desktop-light.webp" width="225" alt="Dial · Capturas reales"></a>
<a href="docs/galeria/jogos/20-mobile-dark.webp"><img src="docs/galeria/jogos/20-mobile-dark.webp" width="225" alt="Dial · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | parejas que alcanzan un total | |
|---|---|---:|---|
| 01 | 4 posiciones | 2 | Referencia |
| 02 | 6 posiciones | 5 | Tablero con semilla |
| 03 | 6 posiciones | 7 | Referencia |
| 04 | 6 posiciones | 7 | Tablero con semilla |
| 05 | 8 posiciones | 12 | Referencia |
| 06 | 10 posiciones | 13 | Tablero con semilla |
| 07 | 10 posiciones | 21 | Referencia |
| 08 | 12 posiciones | 26 | Tablero con semilla |
| 09 | 12 posiciones | 29 | Referencia |
| 10 | 12 posiciones | 27 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | parejas que alcanzan un total | |
|---|---|---:|---|
| Fácil | 6 posiciones | 4 |  |
| Medio | 8 posiciones | 8 |  |
| Difícil | 12 posiciones | 21 |  |

[Manual PDF](docs/edition/20-dial/manual.pdf) · [README](docs/edition/20-dial/README.md) · [Código](src/logic/rings.mjs)

</details>

<details>
<summary>21 · Wave</summary>

**Patrones. Cruza cambios de orientación en dos ejes.**

**Reglas y objetivo:** Rellena con trazos verticales y horizontales. Cada pista del borde cuenta los cambios entre vecinos de su fila o columna.

**Símbolos y pistas:** Trazos verticales y horizontales; los números del borde cuentan cambios en su fila o columna.

**Controles:** Pulsa la misma casilla para alternar: vertical, horizontal y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Cuenta los cambios, no los trazos. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Cuenta los cambios entre trazos consecutivos, no los trazos en una dirección. Un cero obliga a que toda la línea sea igual.

**Error común:** Dos trazos horizontales vecinos no suman ningún cambio; un horizontal junto a un vertical suma uno.

**Estrategia avanzada:** Usa la paridad en los extremos: con una pista par, el primer y el último trazo tienen la misma orientación; con una impar, son distintos. Cruza este dato con una pista perpendicular. En un tramo largo de trazos iguales, los únicos cambios se dan en sus límites.

**Progresión:** Pasa de líneas uniformes a cruces cuyos totales permiten varios tramos. Sigue dónde empiezan y terminan, no solo cuántas casillas están llenas.

[![Diagrama independiente de práctica: Wave](docs/edition/21-wave/practice.png)](docs/edition/21-wave/practice.png)

<a href="docs/galeria/jogos/21-desktop-light.webp"><img src="docs/galeria/jogos/21-desktop-light.webp" width="225" alt="Wave · Capturas reales"></a>
<a href="docs/galeria/jogos/21-mobile-dark.webp"><img src="docs/galeria/jogos/21-mobile-dark.webp" width="225" alt="Wave · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 4 × 4 | 8 | Tablero con semilla |
| 03 | 4 × 4 | 11 | Referencia |
| 04 | 5 × 5 | 14 | Tablero con semilla |
| 05 | 5 × 5 | 18 | Referencia |
| 06 | 5 × 5 | 21 | Tablero con semilla |
| 07 | 6 × 6 | 27 | Referencia |
| 08 | 7 × 7 | 32 | Tablero con semilla |
| 09 | 7 × 7 | 37 | Referencia |
| 10 | 8 × 8 | 44 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Medio | 5 × 5 | 12 |  |
| Difícil | 7 × 7 | 23 |  |

[Manual PDF](docs/edition/21-wave/manual.pdf) · [README](docs/edition/21-wave/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>22 · Perforate</summary>

**Líneas. Recubre un espacio sin dejar huecos.**

**Reglas y objetivo:** Usa un punto lleno y un círculo vacío como esquinas opuestas. Cubre el tablero con rectángulos sin solapes ni marcas adicionales.

**Símbolos y pistas:** Punto lleno y círculo vacío forman esquinas opuestas; el sombreado señala las casillas ocupadas.

**Controles:** Toca las marcas opuestas en cualquier orden. Un rectángulo puede medir una sola casilla de ancho o de alto. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Lee cada pareja propuesta como parte de un rectángulo. Comprueba el espacio que reserva antes de elegir otra.

**Error común:** Una tira de una casilla de ancho es un rectángulo válido. No basta con cubrir las marcas: cada casilla se cubre exactamente una vez.

**Estrategia avanzada:** Revisa las esquinas del tablero y las franjas estrechas sin cubrir antes de rellenar el centro. Enumera las parejas de esquinas opuestas cuyos rectángulos alcanzan cada zona sin encerrar otra marca. Si solo un rectángulo alcanza una casilla, comprueba qué huecos dejaría antes de confirmarlo.

**Progresión:** Empieza por esquinas de pareja evidente; después, los rectángulos compiten por franjas estrechas y las consecuencias aparecen en el espacio que sobra.

[![Diagrama independiente de práctica: Perforate](docs/edition/22-perforate/practice.png)](docs/edition/22-perforate/practice.png)

<a href="docs/galeria/jogos/22-desktop-light.webp"><img src="docs/galeria/jogos/22-desktop-light.webp" width="225" alt="Perforate · Capturas reales"></a>
<a href="docs/galeria/jogos/22-mobile-dark.webp"><img src="docs/galeria/jogos/22-mobile-dark.webp" width="225" alt="Perforate · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | rectángulos | |
|---|---|---:|---|
| 01 | 3 × 3 | 3 | Referencia |
| 02 | 4 × 4 | 5 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 5 × 5 | 5 | Tablero con semilla |
| 05 | 5 × 5 | 6 | Referencia |
| 06 | 6 × 6 | 8 | Tablero con semilla |
| 07 | 6 × 6 | 8 | Referencia |
| 08 | 7 × 7 | 10 | Tablero con semilla |
| 09 | 7 × 7 | 11 | Referencia |
| 10 | 8 × 8 | 14 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | rectángulos | |
|---|---|---:|---|
| Fácil | 4 × 4 | 6 |  |
| Medio | 6 × 6 | 8 |  |
| Difícil | 8 × 8 | 10 |  |

[Manual PDF](docs/edition/22-perforate/manual.pdf) · [README](docs/edition/22-perforate/README.md) · [Código](src/logic/covers.mjs)

</details>

<details>
<summary>23 · Stride</summary>

**Líneas. Sigue una secuencia ordenada anticipando las salidas.**

**Reglas y objetivo:** Empieza en el círculo vacío. Visita cada punto una vez siguiendo las distancias en orden. Avanza por filas o columnas sin saltar ningún punto.

**Símbolos y pistas:** El círculo vacío indica la salida; los puntos llenos son paradas; la lista impresa fija el orden de las distancias.

**Controles:** Toca el siguiente punto; cuenta los espacios entre centros de casilla. Los puntos visitados también bloquean el paso. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Cuenta los intervalos de centro a centro, en orden. Un punto visitado sigue bloqueando el salto.

**Error común:** Cuenta la distancia entre centros, no las casillas vacías intermedias. Los puntos visitados siguen bloqueando el tramo.

**Estrategia avanzada:** Compara dos distancias seguidas antes de elegir entre destinos válidos. Examina también las últimas distancias hacia atrás: un punto con pocos vecinos accesibles puede tener que visitarse pronto o reservarse para el final. No se puede saltar por encima de un punto intermedio, ni siquiera si ya se visitó.

**Progresión:** Las rutas cortas enseñan distancia y paso libre. Las listas largas repiten distancias y pueden dejar destinos igual de plausibles hasta comprobar los siguientes pasos.

[![Diagrama independiente de práctica: Stride](docs/edition/23-stride/practice.png)](docs/edition/23-stride/practice.png)

<a href="docs/galeria/jogos/23-desktop-light.webp"><img src="docs/galeria/jogos/23-desktop-light.webp" width="225" alt="Stride · Capturas reales"></a>
<a href="docs/galeria/jogos/23-mobile-dark.webp"><img src="docs/galeria/jogos/23-mobile-dark.webp" width="225" alt="Stride · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | mayor salto | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 2 | Referencia |
| 04 | 4 × 4 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 2 | Referencia |
| 06 | 6 × 6 | 4 | Tablero con semilla |
| 07 | 6 × 6 | 3 | Referencia |
| 08 | 7 × 7 | 6 | Tablero con semilla |
| 09 | 7 × 7 | 4 | Referencia |
| 10 | 8 × 8 | 7 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | mayor salto | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Medio | 5 × 5 | 3 |  |
| Difícil | 7 × 7 | 6 |  |

[Manual PDF](docs/edition/23-stride/manual.pdf) · [README](docs/edition/23-stride/README.md) · [Código](src/logic/paired-routes.mjs)

</details>

<details>
<summary>24 · Halfway</summary>

**Posición. Empareja extremos mediante simetría central exacta.**

**Reglas y objetivo:** Une cada punto lleno con un círculo vacío. Cada conexión debe tener un rombo en su punto medio exacto. Usa cada rombo una vez. Las líneas pueden cruzarse.

**Símbolos y pistas:** Los puntos llenos y los círculos vacíos son extremos; los rombos son puntos medios obligatorios, no paradas.

**Controles:** Selecciona un extremo y luego otro del tipo opuesto. La conexión puede tener cualquier inclinación. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** El rombo debe estar en el centro exacto del segmento, no solo sobre él. La conexión puede ser diagonal.

**Error común:** Pasar por un rombo no basta si no está en el centro del segmento. Cruzar otro segmento no infringe la regla.

**Estrategia avanzada:** Para cada rombo, imagina el reflejo de un punto lleno respecto a él y comprueba si la imagen es un círculo vacío libre. Si dos segmentos se disputan un rombo o un extremo, mira si alguno tiene otra opción. Las líneas pueden cruzarse, pero no compartir extremos ni centros.

**Progresión:** Empieza reflejando extremos alrededor de rombos aislados. Después, varias parejas pueden disputar un mismo punto medio; reservar extremos y rombos libres resulta decisivo.

[![Diagrama independiente de práctica: Halfway](docs/edition/24-halfway/practice.png)](docs/edition/24-halfway/practice.png)

<a href="docs/galeria/jogos/24-desktop-light.webp"><img src="docs/galeria/jogos/24-desktop-light.webp" width="225" alt="Halfway · Capturas reales"></a>
<a href="docs/galeria/jogos/24-mobile-dark.webp"><img src="docs/galeria/jogos/24-mobile-dark.webp" width="225" alt="Halfway · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | parejas | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 4 × 4 | 3 | Tablero con semilla |
| 03 | 4 × 4 | 4 | Referencia |
| 04 | 4 × 4 | 5 | Tablero con semilla |
| 05 | 5 × 5 | 6 | Referencia |
| 06 | 6 × 6 | 9 | Tablero con semilla |
| 07 | 6 × 6 | 8 | Referencia |
| 08 | 6 × 6 | 10 | Tablero con semilla |
| 09 | 7 × 7 | 11 | Referencia |
| 10 | 8 × 8 | 15 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | parejas | |
|---|---|---:|---|
| Fácil | 4 × 4 | 3 |  |
| Medio | 6 × 6 | 6 |  |
| Difícil | 7 × 7 | 10 |  |

[Manual PDF](docs/edition/24-halfway/manual.pdf) · [README](docs/edition/24-halfway/README.md) · [Código](src/logic/paired-routes.mjs)

</details>

<details>
<summary>25 · Slantwise</summary>

**Líneas. Propaga restricciones mediante vértices compartidos.**

**Reglas y objetivo:** Traza una diagonal por casilla. Cada número cuenta los extremos que llegan a esa esquina.

**Símbolos y pistas:** Las dos inclinaciones de trazo son las opciones de la casilla; los números en los vértices cuentan los extremos que los tocan.

**Controles:** Pulsa la misma casilla para alternar: descendente, ascendente y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Un vértice con cero descarta toda diagonal que lo tocaría. Comprueba ambos extremos de cada trazo nuevo.

**Error común:** Una diagonal toca dos vértices, no cuatro. No descartes un ciclo por ser un ciclo: las reglas solo exigen un trazo por casilla y respetar los recuentos numerados.

**Estrategia avanzada:** En un vértice numerado, resta de la pista los extremos ya dibujados y cuenta las casillas sin decidir que aún podrían tocarlo. Si ambas cifras coinciden, todas deben contribuir; si no falta ningún extremo, todas las diagonales restantes deben alejarse. Luego revisa el otro extremo de cada trazo obligado.

**Progresión:** Empieza por esquinas y bordes con pocas casillas vecinas. Después, encadena deducciones en los vértices interiores donde aún pueden contribuir varias casillas.

[![Diagrama independiente de práctica: Slantwise](docs/edition/25-slantwise/practice.png)](docs/edition/25-slantwise/practice.png)

<a href="docs/galeria/jogos/25-desktop-light.webp"><img src="docs/galeria/jogos/25-desktop-light.webp" width="225" alt="Slantwise · Capturas reales"></a>
<a href="docs/galeria/jogos/25-mobile-dark.webp"><img src="docs/galeria/jogos/25-mobile-dark.webp" width="225" alt="Slantwise · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | deducciones del solucionador | |
|---|---|---:|---|
| 01 | 2 × 2 | 4 | Referencia |
| 02 | 3 × 3 | 9 | Tablero con semilla |
| 03 | 3 × 3 | 9 | Referencia |
| 04 | 4 × 4 | 16 | Tablero con semilla |
| 05 | 4 × 4 | 16 | Referencia |
| 06 | 5 × 5 | 25 | Tablero con semilla |
| 07 | 5 × 5 | 25 | Referencia |
| 08 | 6 × 6 | 36 | Tablero con semilla |
| 09 | 6 × 6 | 36 | Referencia |
| 10 | 7 × 7 | 49 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | deducciones del solucionador | |
|---|---|---:|---|
| Fácil | 3 × 3 | 9 |  |
| Medio | 4 × 4 | 16 |  |
| Difícil | 5 × 5 | 25 |  |

[Manual PDF](docs/edition/25-slantwise/manual.pdf) · [README](docs/edition/25-slantwise/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>26 · Odd Tracks</summary>

**Patrones. Razona con paridad en recorridos que se cruzan.**

**Reglas y objetivo:** Llena todos los círculos. Cada flecha invierte los círculos de su recorrido hasta el borde. Dos inversiones en un círculo se anulan.

**Símbolos y pistas:** Las flechas exteriores activan los recorridos; los círculos están llenos o vacíos; un botón de flecha relleno está activo.

**Controles:** Toca cualquier flecha. Un botón lleno señala una vía activa; vuelve a tocarlo para desactivarla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Sigue la flecha hasta el borde. Los recorridos pueden superponerse; dos inversiones restauran el estado anterior del círculo.

**Error común:** Un recorrido invierte los círculos en lugar de llenarlos de forma permanente. Otro recorrido activo que atraviese el mismo círculo puede volver a vaciarlo.

**Estrategia avanzada:** Un círculo alcanzado por un solo recorrido determina si ese recorrido debe activarse. En los cruces, dos recorridos activos se anulan: analiza la paridad de los demás. Un círculo inicialmente vacío necesita un número impar de inversiones; uno inicialmente lleno, un número par.

**Progresión:** Lee primero los recorridos aislados. En tableros más densos, las intersecciones pueden exigir compensar una inversión útil con otra en distinto lugar.

[![Diagrama independiente de práctica: Odd Tracks](docs/edition/26-odd-tracks/practice.png)](docs/edition/26-odd-tracks/practice.png)

<a href="docs/galeria/jogos/26-desktop-light.webp"><img src="docs/galeria/jogos/26-desktop-light.webp" width="225" alt="Odd Tracks · Capturas reales"></a>
<a href="docs/galeria/jogos/26-mobile-dark.webp"><img src="docs/galeria/jogos/26-mobile-dark.webp" width="225" alt="Odd Tracks · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | cruces | |
|---|---|---:|---|
| 01 | 2 × 2 | 2 | Referencia |
| 02 | 3 × 3 | 5 | Tablero con semilla |
| 03 | 3 × 3 | 6 | Referencia |
| 04 | 4 × 4 | 10 | Tablero con semilla |
| 05 | 4 × 4 | 9 | Referencia |
| 06 | 5 × 5 | 18 | Tablero con semilla |
| 07 | 5 × 5 | 20 | Referencia |
| 08 | 6 × 6 | 26 | Tablero con semilla |
| 09 | 6 × 6 | 27 | Referencia |
| 10 | 7 × 7 | 34 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | cruces | |
|---|---|---:|---|
| Fácil | 3 × 3 | 3 |  |
| Medio | 5 × 5 | 11 |  |
| Difícil | 7 × 7 | 29 |  |

[Manual PDF](docs/edition/26-odd-tracks/manual.pdf) · [README](docs/edition/26-odd-tracks/README.md) · [Código](src/logic/pattern-grids.mjs)

</details>

<details>
<summary>27 · Sight Line</summary>

**Posición. Combina líneas de visión que se cruzan.**

**Reglas y objetivo:** Encuentra los puntos ocultos. Cada flecha cuenta los puntos hasta el borde en su dirección, incluso a través de otras pistas.

**Símbolos y pistas:** Las flechas marcan la dirección y sus números cuentan los puntos del rayo; una pista subrayada ya tiene la cantidad pedida.

**Controles:** Toca varias veces: marca → × (nota) → vacío. Una pista subrayada ya ve tantos puntos como indica. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Sigue cada rayo en la dirección de la flecha. Sigue hasta el borde: las otras pistas no bloquean el rayo.

**Error común:** Otras pistas no detienen el rayo, pero sus casillas no guardan puntos ocultos. Un punto puede satisfacer más de una flecha.

**Estrategia avanzada:** Cuando un rayo ya cumpla su pista, sus otras casillas no pueden tener un punto. Retíralas de las opciones de todos los rayos que lo cruzan. Una flecha diagonal mantiene su dirección hasta el borde; encontrar otra flecha no la bloquea.

**Progresión:** Empieza por rayos con casillas disponibles fáciles de contar. Las cuadrículas más complejas cruzan direcciones y una exclusión en un rayo restringe otro a distancia.

[![Diagrama independiente de práctica: Sight Line](docs/edition/27-sight-line/practice.png)](docs/edition/27-sight-line/practice.png)

<a href="docs/galeria/jogos/27-desktop-light.webp"><img src="docs/galeria/jogos/27-desktop-light.webp" width="225" alt="Sight Line · Capturas reales"></a>
<a href="docs/galeria/jogos/27-mobile-dark.webp"><img src="docs/galeria/jogos/27-mobile-dark.webp" width="225" alt="Sight Line · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | direcciones | |
|---|---|---:|---|
| 01 | 3 × 3 | 2 | Referencia |
| 02 | 3 × 3 | 2 | Tablero con semilla |
| 03 | 4 × 4 | 5 | Referencia |
| 04 | 4 × 4 | 3 | Tablero con semilla |
| 05 | 5 × 5 | 6 | Referencia |
| 06 | 5 × 5 | 6 | Tablero con semilla |
| 07 | 5 × 5 | 4 | Referencia |
| 08 | 5 × 5 | 6 | Tablero con semilla |
| 09 | 6 × 6 | 3 | Referencia |
| 10 | 6 × 6 | 4 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | direcciones | |
|---|---|---:|---|
| Fácil | 4 × 4 | 5 |  |
| Medio | 5 × 5 | 5 |  |
| Difícil | 6 × 6 | 5 |  |

[Manual PDF](docs/edition/27-sight-line/manual.pdf) · [README](docs/edition/27-sight-line/README.md) · [Código](src/logic/deductions.mjs)

</details>

<details>
<summary>28 · Tandem</summary>

**Posición. Descarta parejas incompatibles a través de las fronteras entre regiones.**

**Reglas y objetivo:** Coloca una pareja de puntos contiguos en cada región de borde grueso. Las parejas de regiones distintas solo pueden tocarse en diagonal.

**Símbolos y pistas:** Los contornos gruesos delimitan regiones; la línea une los puntos vecinos; la cruz anota una hipótesis.

**Controles:** Pulsa la misma casilla para alternar: punto, cruz y vacío; la cruz solo es una nota. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. Los puntos fijos cuentan; una línea une cada pareja completa. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Considera las casillas vecinas como parejas en cada región. Antes de marcar, verifica que el punto no bloquee la región del otro lado del borde.

**Error común:** Entre regiones se permite tocarse en diagonal, pero no por un lado. En una misma región, los dos puntos deben tocarse por un lado, no por una esquina.

**Estrategia avanzada:** Compara parejas completas, no puntos aislados. Si todas las parejas posibles de una región ocupan la misma casilla fronteriza, las casillas de la otra región que comparten un lado con ella quedan descartadas. Un punto fijo cuenta para la pareja; una tachadura es una nota personal, no una pista impresa.

**Progresión:** Empieza por puntos fijos y regiones estrechas. Después, las parejas que compiten en varias fronteras obligan a comprobar las consecuencias en las regiones vecinas antes de marcar.

[![Diagrama independiente de práctica: Tandem](docs/edition/28-tandem/practice.png)](docs/edition/28-tandem/practice.png)

<a href="docs/galeria/jogos/28-desktop-light.webp"><img src="docs/galeria/jogos/28-desktop-light.webp" width="225" alt="Tandem · Capturas reales"></a>
<a href="docs/galeria/jogos/28-mobile-dark.webp"><img src="docs/galeria/jogos/28-mobile-dark.webp" width="225" alt="Tandem · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | regiones pendientes | |
|---|---|---:|---|
| 01 | 3 × 3 | 1 | Referencia |
| 02 | 4 × 4 | 2 | Tablero con semilla |
| 03 | 4 × 4 | 2 | Referencia |
| 04 | 5 × 5 | 4 | Tablero con semilla |
| 05 | 5 × 5 | 5 | Referencia |
| 06 | 7 × 7 | 5 | Tablero con semilla |
| 07 | 6 × 6 | 7 | Referencia |
| 08 | 7 × 7 | 8 | Tablero con semilla |
| 09 | 7 × 7 | 10 | Referencia |
| 10 | 8 × 8 | 11 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | regiones pendientes | |
|---|---|---:|---|
| Fácil | 4 × 4 | 2 |  |
| Medio | 5 × 5 | 2 |  |
| Difícil | 7 × 7 | 3 |  |

[Manual PDF](docs/edition/28-tandem/manual.pdf) · [README](docs/edition/28-tandem/README.md) · [Código](src/logic/tandem.mjs)

</details>

<details>
<summary>29 · Split Vote</summary>

**Patrones. Compara totales en bloques superpuestos de cuatro casillas.**

**Reglas y objetivo:** Rellena con ● y △. Cada pista abarca las cuatro casillas de alrededor: tres del símbolo indicado, o dos de cada para =.

**Símbolos y pistas:** Rellena con ● o △; una pista de círculo o triángulo pide tres de su símbolo; = pide dos de cada.

**Controles:** Pulsa la misma casilla para alternar: punto, triángulo y vacío. Elige antes un símbolo solo para colocarlo directamente en la siguiente casilla. En el ordenador, haz clic o enfoca un control y pulsa Intro; en pantallas táctiles, tócalo.

**Primer enfoque:** Compara dos pistas que se superponen. Descuenta mentalmente las casillas comunes para ver qué dice cada pista de sus casillas exclusivas.

**Error común:** El signo igual restringe el bloque completo de cuatro casillas; no exige diagonales iguales ni ninguna disposición concreta.

**Estrategia avanzada:** Convierte cada pista en una cuenta de círculos llenos entre cuatro casillas: círculo significa tres, triángulo significa uno y el signo igual significa dos. Resta las metas de dos pistas adyacentes; las casillas comunes se cancelan. Una diferencia de dos obliga a que las dos casillas exclusivas del bloque mayor sean círculos y las otras dos sean triángulos.

**Progresión:** Empieza completando una pista casi resuelta. Más adelante, los bloques superpuestos dejan varias casillas abiertas a la vez; comparar sus metas puede forzar símbolos lejos de los datos iniciales.

[![Diagrama independiente de práctica: Split Vote](docs/edition/29-split-vote/practice.png)](docs/edition/29-split-vote/practice.png)

<a href="docs/galeria/jogos/29-desktop-light.webp"><img src="docs/galeria/jogos/29-desktop-light.webp" width="225" alt="Split Vote · Capturas reales"></a>
<a href="docs/galeria/jogos/29-mobile-dark.webp"><img src="docs/galeria/jogos/29-mobile-dark.webp" width="225" alt="Split Vote · Capturas reales"></a>

**Diez posiciones de la campaña**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| 01 | 3 × 3 | 5 | Referencia |
| 02 | 4 × 4 | 7 | Tablero con semilla |
| 03 | 4 × 4 | 10 | Referencia |
| 04 | 4 × 4 | 11 | Tablero con semilla |
| 05 | 4 × 4 | 12 | Referencia |
| 06 | 5 × 5 | 16 | Tablero con semilla |
| 07 | 5 × 5 | 20 | Referencia |
| 08 | 6 × 6 | 26 | Tablero con semilla |
| 09 | 6 × 6 | 32 | Referencia |
| 10 | 7 × 7 | 39 | Tablero con semilla |

**Muestra con semilla 2026**

| # | Tamaño | casillas vacías | |
|---|---|---:|---|
| Fácil | 3 × 3 | 4 |  |
| Medio | 4 × 4 | 9 |  |
| Difícil | 5 × 5 | 16 |  |

[Manual PDF](docs/edition/29-split-vote/manual.pdf) · [README](docs/edition/29-split-vote/README.md) · [Código](src/logic/split-vote.mjs)

</details>

<a id="books"></a>
## Libros

<a href="docs/edition/books/concept.pdf"><img src="docs/edition/books/concept-cover.png" width="100" alt="Concepto y curaduría"></a> [Concepto y curaduría](docs/edition/books/concept.pdf)

<a href="docs/edition/books/brand.pdf"><img src="docs/edition/books/brand-cover.png" width="100" alt="Manual de marca"></a> [Manual de marca](docs/edition/books/brand.pdf)

<a href="docs/edition/books/interface.pdf"><img src="docs/edition/books/interface-cover.png" width="100" alt="Interfaz y accesibilidad"></a> [Interfaz y accesibilidad](docs/edition/books/interface.pdf)

<a href="docs/edition/books/games.pdf"><img src="docs/edition/books/games-cover.png" width="100" alt="Guía de todos los juegos"></a> [Guía de todos los juegos](docs/edition/books/games.pdf)

<a href="docs/edition/books/levels.pdf"><img src="docs/edition/books/levels-cover.png" width="100" alt="Cuaderno de diseño de niveles"></a> [Cuaderno de diseño de niveles](docs/edition/books/levels.pdf)

<a href="docs/edition/books/generation.pdf"><img src="docs/edition/books/generation-cover.png" width="100" alt="Generación y pistas"></a> [Generación y pistas](docs/edition/books/generation.pdf)

<a id="verification"></a>
## Guías y verificación

<details>
<summary>Guías y verificación</summary>

En `src/app` están el renderizado, las etiquetas accesibles y el progreso; `src/logic` reúne motores independientes; `tools` reproduce campañas, documentos y recursos sin conexión; `tests` verifica reglas y flujos; `docs/referencia` conserva la referencia aprobada. Consulta ingeniería para límites y evidencias. No se presuponen licencias de recursos externos.

- [Documentación](docs/README.md)
- [Edición para jugadores](docs/edition/README.md)
- [Ingeniería](docs/engenharia/README.md)
- [Matriz](docs/engenharia/matriz.csv)
- [Modo sin conexión](docs/engenharia/pwa.md)
- [Revisión de dificultad](docs/engenharia/dificuldade.md)
- [Tutoriales](docs/engenharia/tutoriais.md)
- [Pistas](docs/engenharia/dicas.md)
- [Paquete original](docs/referencia/Dot-and-Rule-Prompt.md)
- [Pruebas](tests/README.md)

```sh
node docs/referencia/testes/campanha.cjs
node docs/referencia/testes/inflow.cjs
node --test tests/*.test.mjs
node tools/build-campaign.mjs --check
node tools/build-tutorials.mjs --check
node tools/build-offline.mjs --check
node tools/generator-audit.mjs
python3 tools/check-edition.py
```

</details>
