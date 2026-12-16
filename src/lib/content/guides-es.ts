import type { GuideCopy, GuideSlug } from "./guides";

/**
 * Guide in spagnolo (25/09/2026): solo i testi. Categoria, carte, lista del mazzo, copertina, data e tempo di
 * lettura vengono dalla versione inglese in guides.ts (`getGuides`), così restano scritti in un posto solo.
 * Una guida nuova si scrive nelle tre lingue: inglese e italiano in guides.ts, spagnolo qui (il tipo lo pretende).
 * Stesse regole delle altre lingue: link interni con /es/, ancore {#…} in spagnolo, nomi delle carte in inglese.
 */
export const esText: Record<GuideSlug, GuideCopy> = {
  "origins-tcg-legendaries": {
    title: "Las 15 Legendarias de Origins TCG: cartas, estadísticas, parches y mazos",
    metaTitle: "Legendarias de Origins TCG: las 15 y sus mazos",
    excerpt: "Las 15 Legendarias de Origins TCG, el juego de cartas de Koin Games: coste, estadísticas, texto oficial, cartas que crean, cambios de los parches y mazos.",
    faq: [
      {
        q: "¿Cuántas Legendarias hay en Origins TCG?",
        a: "Quince jugables: Cinderella, Beowulf, Dorothy, Dracula, Mulan, Phantom of the Opera, Queen of Hearts, Van Helsing, Wicked Stepmother, Dr. Frank, Merlin, King Arthur, Legion of the Dead, Three Not So Little Pigs y Robin Hood. Dr. Frank llegó al juego con el parche del 4 de noviembre de 2026, Beowulf con la actualización 0.9 del 8 de diciembre de 2026 y Cinderella y Phantom of the Opera con el parche 0.9.1 del 16 de diciembre de 2026. La base de datos de OriginsMeta conserva otras seis que ya no están en el juego.",
      },
      {
        q: "¿Cuántas Legendarias puede tener un mazo?",
        a: "Una. Un mazo es una Legendaria más doce cartas base jugadas en dos copias cada una, 25 cartas en total. En Conquest llevas más de un mazo: en Big Bob's Playtest Battle cada uno necesitaba una Legendaria distinta; los anuncios de la Crimson Cup no lo dicen, y nuestro deck builder avisa si dos mazos tienen la misma.",
      },
      {
        q: "¿Qué Legendaria está en más mazos?",
        a: "A 25 de septiembre de 2026, Three Not So Little Pigs, que lidera 4 de los 20 mazos publicados en OriginsMeta; Van Helsing lidera 3 y Wicked Stepmother ninguno. Mide la popularidad en el sitio, no la fuerza, y el recuento actualizado está en la página Las más jugadas de la tier list.",
      },
      {
        q: "¿Hay alguna Legendaria que sea un hechizo?",
        a: "Sí, una sola: Legion of the Dead, un hechizo de 7 de maná que llena tu tablero de Zombies 2/2.",
      },
    ],
    body: `
## En resumen {#en-resumen}

- Origins TCG tiene **quince Legendarias** jugables: una cuesta 3 de maná, ocho 4, dos 5, tres 7 y una 8. La duodécima, Dr. Frank, llegó al juego con el [parche del 4 de noviembre de 2026](/es/news/balance-patch-1104-cyber-queen) y cuesta 5 desde el [parche del 17 de noviembre de 2026](/es/news/balance-patch-1117-sherwood-forest). La decimotercera, Beowulf, llegó con la [actualización 0.9](/es/news/patch-notes-0-9) del 8 de diciembre de 2026. Las dos últimas, Cinderella y Phantom of the Opera, llegaron con el [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
- Catorce son unidades y una es un hechizo, Legion of the Dead. Siete son Good, cinco Evil y tres Neutral.
- Cinco crean otras cartas con su texto: Cinderella, Dracula, Van Helsing, Legion of the Dead y Three Not So Little Pigs.
- De las once que estaban en el juego antes de noviembre, siete cambiaron en los parches de equilibrio entre agosto y el 21 de septiembre de 2026; Dracula, Van Helsing, Legion of the Dead y Robin Hood no. El [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026 no reequilibró ninguna y las notas de la versión 0.8 del 27 de octubre de 2026, la primera del Acceso anticipado, no citan cambios en las cartas; el parche del 4 de noviembre de 2026 convirtió a Dorothy en una 3/3. El parche 0.9.1 dio Renacer a Dr. Frank e hizo que los hechizos de los poderes legendarios de Dorothy y Merlin cuesten 1 menos.
- Los 20 mazos publicados en OriginsMeta hasta las 20:00 (CEST) del 25 de septiembre de 2026 usan diez de las once Legendarias que entonces estaban en el juego: Three Not So Little Pigs lidera cuatro, Van Helsing tres, Wicked Stepmother ninguno. Seis Legendarias tienen una guía de OriginsMeta sobre uno de sus mazos.

Aquí abajo las Legendarias van por orden de coste y, con el mismo coste, por orden alfabético. La guía describe lo que hace cada carta, no lo fuerte que es: para eso está nuestra [tier list de Origins TCG](/es/tier-list), que el 9 de noviembre de 2026 clasificó las Legendarias según el [win rate de Analytics](/es/analytics) y la Crimson Cup, como explica [el artículo sobre la tier list](/es/news/origins-tcg-tier-list-legendaries-november-2026). El win rate cambia con la [clasificatoria](/es/guides/origins-tcg-ranked) y con cada parche.

## Las 15 Legendarias en una tabla {#tabla}

| Legendaria | Coste | Poder/Salud | Alineamiento | Mazos |
| --- | --- | --- | --- | --- |
| [Cinderella](/es/cards/cinderella) | 3 | 2/2 | Good | 0 |
| [Beowulf](/es/cards/beowulf) | 4 | 2/5 | Good | 0 |
| [Dorothy](/es/cards/dorothy) | 4 | 3/3 | Good | 2 |
| [Dracula](/es/cards/dracula) | 4 | 3/2 | Evil | 2 |
| [Mulan](/es/cards/mulan) | 4 | 2/4 | Good | 1 |
| [Phantom of the Opera](/es/cards/phantom-of-the-opera) | 4 | 1/7 | Evil | 0 |
| [Queen of Hearts](/es/cards/queen-of-hearts) | 4 | 3/3 | Evil | 2 |
| [Van Helsing](/es/cards/van-helsing) | 4 | 3/4 | Good | 3 |
| [Wicked Stepmother](/es/cards/wicked-stepmother) | 4 | 4/6 | Evil | 0 |
| [Dr. Frank](/es/cards/dr-frank) | 5 | 2/2 | Evil | 0 |
| [Merlin](/es/cards/merlin) | 5 | 5/5 | Neutral | 1 |
| [King Arthur](/es/cards/king-arthur) | 7 | 7/7 | Good | 2 |
| [Legion of the Dead](/es/cards/legion-of-the-dead) | 7 | hechizo | Neutral | 2 |
| [Three Not So Little Pigs](/es/cards/three-not-so-little-pigs) | 7 | 3/3 | Neutral | 4 |
| [Robin Hood](/es/cards/robin-hood) | 8 | 4/4 | Good | 1 |

La última columna cuenta los mazos que lidera cada Legendaria entre los 20 publicados en OriginsMeta desde el 15 de septiembre hasta las 20:00 (CEST) del 25 de septiembre de 2026, cuando Dr. Frank, Beowulf, Cinderella y Phantom of the Opera todavía no estaban en el juego. Mide la popularidad en el sitio, no la fuerza ni el win rate; el recuento actualizado está en [Las más jugadas](/es/tier-list/most-played).

## Qué hace la Legendaria en un mazo {#en-el-mazo}

- **Una por mazo.** Un mazo es una Legendaria más doce cartas base, y el juego añade una segunda copia de cada carta base: 25 cartas en juego, según el AMA del equipo de Koin Games. El [deck builder](/es/deck-builder) comprueba la regla.
- **Tu rival la ve.** El parche 0.6.1 del playtest cerrado (14 de agosto de 2026) añadió la vista previa de la Legendaria del rival durante el mulligan, según las [notas oficiales del parche](https://store.steampowered.com/news/app/4429430/view/1840944183780414).
- **En Conquest da nombre al mazo.** En la Crimson Cup cada jugador lleva tres mazos, y cuando baneas uno de los mazos de tu rival solo ves su Legendaria ([reglas de la Crimson Cup](/es/news/crimson-cup-format-check-in)). Los anuncios no dicen si las tres Legendarias tienen que ser distintas; en Big Bob's Playtest Battle tenían que serlo. Cómo armar los tres mazos: nuestra [guía de Conquest](/es/guides/origins-tcg-conquest).

Los textos de las cartas citados aquí abajo son los oficiales del juego, leídos en el juego en español. Los costes y las estadísticas se comprobaron carta por carta el 8 de diciembre de 2026; los cambios posteriores vienen de las notas del parche. Las sagas y las notas sobre cada leyenda son de OriginsMeta. Los parches son los que seguimos en [MetaShifting](/es/metashifting): las actualizaciones 0.6.1, 0.6.2 y 0.6.3 del playtest (agosto de 2026), el parche del 21 de septiembre de 2026, el parche 0.7 del 29 de septiembre de 2026, que no reequilibró ninguna Legendaria, el parche del 4 de noviembre de 2026, que convirtió a Dorothy en una 3/3 y trajo a Dr. Frank, el parche del 17 de noviembre de 2026, que bajó en 1 el coste de Dr. Frank, la actualización 0.9 del 8 de diciembre de 2026, que trajo a Beowulf, y el parche 0.9.1 del 16 de diciembre de 2026, que trajo a Cinderella y Phantom of the Opera. El poder legendario de cada una, tal como lo muestra el juego, está en su ficha. Todavía no hemos comprobado en el juego actualizado los textos de Cinderella y Phantom of the Opera ni el nuevo Renacer de Dr. Frank.

## Cinderella {#cinderella}

**3 de maná · 2/2 · unidad · Good** · Saga: Cuentos de hadas

> Al revelar: Añade un Glass Slipper a tu mano.

> Tengo +1⚔️/+1❤️ por cada personaje devuelto del juego a una mano esta partida.

- **De vuelta con el parche 0.9.1.** Llegó al juego con el [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026, como Legendaria de uno de sus dos mazos nuevos.
- **La leyenda.** La muchacha de la ceniza que va al baile en una carroza de calabaza y pierde un zapatito en la escalinata, de Perrault (1697).
- **Su poder legendario.** Añade [Glass Slipper](/es/cards/glass-slipper) a tu mano al empezar la partida: un hechizo de 1 de maná que devuelve a la mano de sus dueños a un aliado y al enemigo que tiene enfrente.
- **Parches.** Sin cambios desde que está en el juego.
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Ninguno: la carta todavía no estaba en el juego. Los mazos que la usan ahora se cuentan en [Las más jugadas](/es/tier-list/most-played).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Cinderella, carta Legendaria: estadísticas y texto](/es/cards/cinderella).

## Beowulf {#beowulf}

**4 de maná · 2/5 · unidad · Good** · Saga: Mitos y folclore

> Cuando sobrevivo a un daño, obtengo +2⚔️ e inflijo 2 de daño a la barrera del oponente aquí.

- **En el juego desde diciembre.** Llegó al juego con la [actualización 0.9](/es/news/patch-notes-0-9) del 8 de diciembre de 2026, junto con otras once cartas.
- **La leyenda.** El héroe gauta del poema épico en inglés antiguo que mata a Grendel con las manos desnudas.
- **Su poder legendario.** Añade [Dragon's Breath](/es/cards/dragons-breath) a tu mano al empezar la partida: un hechizo de 1 de maná que inflige 1 de daño a un aliado, y ese aliado inflige daño igual a su ⚔️ al enemigo que tiene enfrente.
- **Parches.** Sin cambios desde que está en el juego.
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Ninguno: todavía no estaba en el juego. Los mazos que lo usan ahora se cuentan en [Las más jugadas](/es/tier-list/most-played).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Beowulf, carta Legendaria: estadísticas y texto](/es/cards/beowulf).

## Dorothy {#dorothy}

**4 de maná · 3/3 · unidad · Good** · Saga: Tierra de Oz

> Puedo Moverme cada ronda.
>
> Tengo +1⚔️/+1❤️ por cada vez que un aliado se movió esta partida.

- **La leyenda.** La chica de Kansas a la que un tornado lleva hasta Oz en la novela de L. Frank Baum de 1900.
- **Parches.** Parche del 21 de septiembre de 2026: maná de 5 a 4 ([notas del parche](/es/news/demo-patch-notes-0921)); parche del 4 de noviembre de 2026: de 1/1 a 3/3 ([notas del parche](/es/news/balance-patch-1104-cyber-queen)); parche 0.9.1: el [Twister Toss](/es/cards/twister-toss) de su poder legendario cuesta 1 menos ([notas del parche](/es/news/patch-notes-1216-phantom-cinderella)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Dos: [Dorothy Combo](/es/decks/community/dorothy-combo-7503) y [Move/Combo](/es/decks/community/move-combo-075a).
- **Guía.** [Guía del mazo de Dorothy: Dorothy Combo](/es/guides/dorothy-combo-guide).
- **Ficha.** [Dorothy, carta Legendaria: estadísticas y texto](/es/cards/dorothy).

## Dracula {#dracula}

**4 de maná · 3/2 · unidad · Evil** · Saga: Terror gótico

> Cuando descartas, vuelvo de tu cementerio a la mano.
>
> Al revelar: Invoca Brides of Dracula [2⚔️/2❤️] en un espacio aleatorio aquí.

- **La leyenda.** El conde transilvano de la novela de Bram Stoker de 1897.
- **Cartas que crea.** [Brides of Dracula](/es/cards/brides-of-dracula), una 2/2 que, según su texto, cada vez que descartas una carta inflige 1 de daño a la barrera del oponente en su ubicación y obtiene +1❤️ (carta creada: texto no verificado en el juego).
- **Parches.** Dracula no ha cambiado. Brides of Dracula bajó de 3 a 2 de maná con el parche 0.6.2 ([notas del parche](/es/news/patch-0-6-2)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Dos: [Discard](/es/decks/community/discard-8bff) y [Dracula SUPER FUN](/es/decks/community/dracula-super-fun-d936).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Dracula, carta Legendaria: estadísticas y texto](/es/cards/dracula).

## Mulan {#mulan}

**4 de maná · 2/4 · unidad · Good** · Saga: Balada de Mulán

> Ataque doble
>
> Cuando ocurre una habilidad Al revelar de un aliado, repítela.

- **La leyenda.** La guerrera que ocupa el lugar de su padre en el ejército, de una balada china del siglo VI.
- **Parches.** Parche 0.6.2: estadísticas sin cambios, obtiene Ataque doble además de repetir las habilidades Al revelar de los aliados ([notas del parche](/es/news/patch-0-6-2)). La actualización 0.9 cambió [Reflection](/es/cards/reflection), la carta que su poder legendario añade a tu mano ([notas del parche](/es/news/patch-notes-0-9)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Uno: [On Reveal Mid Range](/es/decks/community/on-reveal-mid-range-772e).
- **Guía.** [Guía del mazo de Mulan: On Reveal Mid Range](/es/guides/on-reveal-midrange-guide).
- **Ficha.** [Mulan, carta Legendaria: estadísticas y texto](/es/cards/mulan).

## Phantom of the Opera {#phantom-of-the-opera}

**4 de maná · 1/7 · unidad · Evil** · Saga: Terror gótico

> Toque mortal

> Cuando sobrevivo a un daño, me muevo un espacio a la derecha.

- **Nuevo con el parche 0.9.1.** Llegó al juego con el [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026, como Legendaria de uno de sus dos mazos nuevos.
- **La leyenda.** El genio desfigurado que ronda la Ópera de París en la novela de Gaston Leroux de 1910.
- **Su poder legendario.** Añade [Phantom's Mask](/es/cards/phantoms-mask) a tu mano al empezar la partida: un hechizo de 1 de maná que mueve a cualquier personaje a un espacio aleatorio.
- **Parches.** Sin cambios desde que está en el juego.
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Ninguno: la carta todavía no estaba en el juego. Los mazos que la usan ahora se cuentan en [Las más jugadas](/es/tier-list/most-played).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Phantom of the Opera, carta Legendaria: estadísticas y texto](/es/cards/phantom-of-the-opera).

## Queen of Hearts {#queen-of-hearts}

**4 de maná · 3/3 · unidad · Evil** · Saga: País de las Maravillas

> Primer golpe
>
> Cuando ocurre una habilidad Al morir de un aliado, repítela.

- **La leyenda.** La furiosa monarca del País de las Maravillas, cuya respuesta a todo es "¡Que les corten la cabeza!".
- **Parches.** Parche 0.6.2: de 5 de maná y 3/5 a 4 de maná y 3/3, y obtiene Primer golpe además de repetir las habilidades Al morir de los aliados ([notas del parche](/es/news/patch-0-6-2)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Dos: [Qoh](/es/decks/community/qoh-f876) y [Just f\\*\\*\\*in em](/es/decks/community/just-f-in-em-bdf2).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Queen of Hearts, carta Legendaria: estadísticas y texto](/es/cards/queen-of-hearts).

## Van Helsing {#van-helsing}

**4 de maná · 3/4 · unidad · Good** · Saga: Terror gótico

> Antes del combate, añade Van Helsing's Tools a tu mano si no está ya allí.

- **La leyenda.** Abraham Van Helsing, el profesor holandés que dirige la caza de Drácula.
- **Cartas que crea.** [Van Helsing's Tools](/es/cards/van-helsings-tools), que te hace elegir y jugar una de cuatro cartas creadas: [Holy Water](/es/cards/holy-water), [Silver Bullet](/es/cards/silver-bullet), [Garlic](/es/cards/garlic) o [Wooden Stake](/es/cards/wooden-stake) (cartas creadas: no están en la colección del juego, y sus textos vienen de los archivos del juego).
- **Parches.** Van Helsing no ha cambiado. Con el parche 0.6.2 Van Helsing's Tools pasó a ser gratis (de 1 a 0 de maná) y la Silver Bullet que crea pasó de 3 de daño a 1 ([notas del parche](/es/news/patch-0-6-2)); con el parche del 21 de septiembre de 2026 la Silver Bullet también puede elegir como objetivo las barreras, y la Wooden Stake puede elegir a personajes con la Salud al máximo, aunque falla si el objetivo no está dañado cuando se revela ([notas del parche](/es/news/demo-patch-notes-0921)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Tres: [Healing Healsing](/es/decks/community/healing-healsing-9411), [Cure Control](/es/decks/community/cure-control-b630) y [CONTROL](/es/decks/community/control-2c2b).
- **Guías.** [Guía del mazo de Van Helsing: Healing Healsing](/es/guides/healing-healsing-guide) y [sus matchups](/es/guides/healing-healsing-matchups).
- **Ficha.** [Van Helsing, carta Legendaria: estadísticas y texto](/es/cards/van-helsing).

## Wicked Stepmother {#wicked-stepmother}

**4 de maná · 4/6 · unidad · Evil** · Saga: Cuentos de hadas

> Toque mortal
>
> Al revelar: Da Toque mortal a tus personajes Malvados.

- **La leyenda.** La cruel madrastra de los cuentos de hadas, de la casa de Cenicienta a la corte de Blancanieves.
- **Parches.** Parche del 21 de septiembre de 2026: Poder de 3 a 4 ([notas del parche](/es/news/demo-patch-notes-0921)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Ninguno de los 20 publicados hasta ahora: construye uno en el [deck builder](/es/deck-builder) y publícalo con una guía.
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Wicked Stepmother, carta Legendaria: estadísticas y texto](/es/cards/wicked-stepmother).

## Dr. Frank {#dr-frank}

**5 de maná · 2/2 · unidad · Evil** · Saga: Terror gótico

> Renacer

> Antes del combate, invoca un personaje aleatorio de tu cementerio en un espacio aleatorio.

- **En el juego desde noviembre.** Llegó al juego con el [parche del 4 de noviembre de 2026](/es/news/balance-patch-1104-cyber-queen) como Legendaria del mazo Relentless que pilota Cyber Queen, el jefe n.º 11, junto con otras siete cartas ([las ocho cartas de Dr. Frank](/es/news/dr-frank-boss-new-cards)). El texto es el leído en el juego el 8 de diciembre de 2026.
- **La leyenda.** Victor Frankenstein, el estudiante que ensambló una criatura viva en la novela de Mary Shelley de 1818.
- **Las cartas de su mazo.** [It's Alive](/es/cards/its-alive), un hechizo de 3 de maná que hace lo mismo una vez, y las dos cartas con Renacer, [Frank's Monster](/es/cards/franks-monster) y [Franken Bride](/es/cards/franken-bride). Su poder legendario añade It's Alive! a tu mano al empezar la partida.
- **Parches.** Parche del 17 de noviembre de 2026: maná de 6 a 5 ([notas del parche](/es/news/balance-patch-1117-sherwood-forest)); parche 0.9.1: obtiene Renacer ([notas del parche](/es/news/patch-notes-1216-phantom-cinderella)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Ninguno: todavía no estaba en el juego. Los mazos que lo usan ahora se cuentan en [Las más jugadas](/es/tier-list/most-played).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Dr. Frank, carta Legendaria: estadísticas y texto](/es/cards/dr-frank).

## Merlin {#merlin}

**5 de maná · 5/5 · unidad · Neutral** · Saga: Leyenda artúrica

> Repite el primer hechizo que juegues cada ronda.

- **La leyenda.** El mago detrás del nacimiento de Arturo y de su llegada al trono, de Geoffrey de Monmouth a Malory.
- **Parches.** Parche 0.6.3: de 3/5 a 5/5, +2 de Poder ([notas del parche](/es/news/patch-0-6-3)); parche 0.9.1: el [Merlin's Prophecy](/es/cards/merlins-prophecy) de su poder legendario cuesta 1 menos ([notas del parche](/es/news/patch-notes-1216-phantom-cinderella)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Uno: Spellcast.
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Merlin, carta Legendaria: estadísticas y texto](/es/cards/merlin).

## King Arthur {#king-arthur}

**7 de maná · 7/7 · unidad · Good** · Saga: Leyenda artúrica

> Escudo
>
> Al revelar: Da Escudo a tus personajes Buenos.

- **La leyenda.** El rey de Britania que fue y que será, el que sacó la espada de la piedra y reunió a la Mesa Redonda.
- **Parches.** Parche 0.6.3: de 5/5 a 7/7 ([notas del parche](/es/news/patch-0-6-3)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Dos: [King of Value Trade](/es/decks/community/king-of-value-trade-fd14) y [Glinda Reborn](/es/decks/community/glinda-reborn-2d6d).
- **Guía.** [Guía del King of Value Trade de King Arthur](/es/guides/king-of-value-trade-guide).
- **Ficha.** [King Arthur, carta Legendaria: estadísticas y texto](/es/cards/king-arthur).

## Legion of the Dead {#legion-of-the-dead}

**7 de maná · hechizo · Neutral** · Saga: Terror gótico

> Llena tu tablero de Zombies [2⚔️/2❤️].

- **La única Legendaria que es un hechizo** del juego.
- **La leyenda.** Un ejército de muertos resucitados, el último argumento del nigromante.
- **Cartas que crea.** [Zombie](/es/cards/zombie), cartas creadas 2/2, tantas como hagan falta para llenar tu tablero.
- **Parches.** Sin cambios.
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Dos: [The Trick-or-Treat Legion](/es/decks/community/the-trick-or-treat-legion-72c4) y [FACE IS THE PLACE](/es/decks/community/face-is-the-place-b049).
- **Guía.** [Guía del mazo de Legion of the Dead](/es/guides/trick-or-treat-legion-guide).
- **Ficha.** [Legion of the Dead, carta Legendaria: estadísticas y texto](/es/cards/legion-of-the-dead).

## Three Not So Little Pigs {#three-not-so-little-pigs}

**7 de maná · 3/3 · unidad · Neutral** · Saga: Cuentos de hadas

> Arrollar
>
> Al revelar: Invoca un Not So Little Pig [3⚔️/3❤️] con Arrollar en un espacio aleatorio de cada otra ubicación.

- **La leyenda.** Los tres cerditos de la paja, los palos y los ladrillos, ya crecidos y no tan fáciles de derribar de un soplido.
- **Cartas que crea.** [Not So Little Pig](/es/cards/not-so-little-pig), un 3/3 con Arrollar, uno en cada una de las otras dos ubicaciones.
- **Parches.** Parche 0.6.2: de 4/4 a 3/3, y los cerdos que invoca también pasaron a ser 3/3 ([notas del parche](/es/news/patch-0-6-2)).
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Cuatro: [3 Pigs Mid Range](/es/decks/community/3-pigs-mid-range-6311), [Value Board](/es/decks/community/value-board-c44a), [VALUE MAXXING](/es/decks/community/value-maxxing-739d) y [AGGRO /MIDRANGE PIGS GM](/es/decks/community/aggro-midrange-pigs-gm-6931).
- **Guías.** [Guía del mazo de Three Not So Little Pigs](/es/guides/three-pigs-midrange-guide) y [sus matchups](/es/guides/three-pigs-midrange-matchups).
- **Ficha.** [Three Not So Little Pigs, carta Legendaria: estadísticas y texto](/es/cards/three-not-so-little-pigs).

## Robin Hood {#robin-hood}

**8 de maná · 4/4 · unidad · Good** · Saga: Sherwood

> Disparo certero 3
>
> Al revelar: Inflige 2 de daño a todos los enemigos.

- **La única Legendaria de 8 de maná** del juego.
- **La leyenda.** El arquero forajido del bosque de Sherwood que roba a los ricos para dar de comer a los pobres, cantado en baladas desde el siglo XIV.
- **Parches.** Sin cambios.
- **Mazos en OriginsMeta a 25 de septiembre de 2026.** Uno: [Buff](/es/decks/community/buff-6f60).
- **Guía.** Todavía no: [mándanos la tuya](/es/guides/submit).
- **Ficha.** [Robin Hood, carta Legendaria: estadísticas y texto](/es/cards/robin-hood).

## Las Legendarias que ya no están en el juego {#fuera-de-la-demo}

Nuestra base de datos conserva también seis Legendarias que ya no están en el juego: [Alice](/es/cards/alice), [Death](/es/cards/death), [Mirror Mirror](/es/cards/mirror-mirror), [Red](/es/cards/red), [Winnie-the-Pooh](/es/cards/winnie-the-pooh) y [Wizard of Oz](/es/cards/wizard-of-oz). Sus fichas mantienen los últimos datos conocidos, no verificados en el juego. Dr. Frank era una de ellas hasta el parche del 4 de noviembre de 2026, Beowulf hasta la actualización 0.9 del 8 de diciembre de 2026 y Cinderella hasta el parche 0.9.1 del 16 de diciembre de 2026. En los AMA, el equipo ha descrito un lanzamiento completo con todo el elenco de cartas Legendarias: las fechas que conocemos están en el [roadmap](/es/guides/roadmap-and-dates).

## De dónde salen los números {#fuentes}

- **Cartas:** la [base de datos de cartas](/es/cards) de OriginsMeta: costes, estadísticas y textos de las cartas jugables comprobados uno por uno en el juego el 8 de diciembre de 2026, en todos los idiomas del sitio. Las estadísticas son las del parche 0.9.1 del 16 de diciembre de 2026; sus cambios y sus dos Legendarias vienen de las notas de Koin y aún no están comprobados en el juego.
- **Parches:** las notas oficiales de los parches en Steam, carta por carta en [MetaShifting](/es/metashifting); las de la versión 0.8 (27 de octubre de 2026, Acceso anticipado) no citan cambios en las cartas.
- **Mazos:** los 20 mazos publicados en OriginsMeta desde el 15 de septiembre hasta las 20:00 (CEST) del 25 de septiembre de 2026 ([todos los mazos de Origins TCG](/es/decks)); el recuento posterior está en [Las más jugadas](/es/tier-list/most-played).

Actualizaremos esta guía cada vez que un parche cambie una Legendaria o el juego añada una nueva.
`,
  },
  "origins-tcg-ranked": {
    title: "La clasificatoria de Origins TCG: Grandmaster, temporada 1 y Puntos de Victoria",
    metaTitle: "Clasificatoria de Origins TCG: Grandmaster y temporada 1",
    excerpt: "La clasificatoria de Origins TCG en Acceso anticipado: la Grandmaster Division abierta desde la 0.8, la temporada 1 hasta diciembre y los Puntos de Victoria.",
    faq: [
      {
        q: "¿Cuándo empezó la clasificatoria de Origins TCG?",
        a: "El 15 de octubre de 2026, con la publicación \"Ranked is here!\" de Koin Games en Steam, cuatro días antes del Steam Next Fest con el que Koin la había anunciado. Desde el 27 de octubre de 2026 se juega en el Acceso anticipado, con la versión 0.8.",
      },
      {
        q: "¿Cuál es el rango más alto de la clasificatoria de Origins TCG?",
        a: "Grandmaster, la división más alta. La versión 0.8 del 27 de octubre de 2026, la primera del Acceso anticipado, abrió la Grandmaster Division con su clasificación mundial.",
      },
      {
        q: "¿Cuáles son las recompensas de la clasificatoria?",
        a: "Según las notas de la versión 0.8 (27 de octubre de 2026), quienes terminen en los rangos más altos la primera temporada clasificatoria del Acceso anticipado recibirán recompensas de edición limitada. Las notas no dicen cuáles son ni a partir de qué rango se consiguen.",
      },
      {
        q: "¿Cuándo termina la temporada 1?",
        a: "El 2 de diciembre de 2026, según el AMA de la hoja de ruta del 6 de noviembre.",
      },
    ],
    body: `
## En resumen {#en-resumen}

- La clasificatoria llegó a la demo de Origins TCG el **15 de octubre de 2026**, con la actualización "Ranked is here!", cuatro días antes del Steam Next Fest. Desde el 27 de octubre de 2026 se juega en el **Acceso anticipado**, con la versión 0.8.
- La versión 0.8 abre la **Grandmaster Division**, la división más alta, con la **clasificación Grandmaster** mundial.
- Quienes terminen en los rangos más altos la **primera temporada clasificatoria del Acceso anticipado** recibirán recompensas de edición limitada. La temporada 1 termina el 2 de diciembre de 2026, según el [AMA de la hoja de ruta del 6 de noviembre](/es/news/origins-tcg-roadmap-ama-recap), y después las temporadas duran seis semanas.
- Lo que ya describían las notas oficiales del playtest de agosto: las divisiones, Grandmaster como la más alta y los **Puntos de Victoria** (VP) que se ganan y se pierden en las partidas clasificatorias, con un cambio de +10 y −10; desde el parche 0.6.2 las partidas en sala no dan VP.
- Lo que Koin todavía no ha dicho: la lista completa de divisiones, si los +10/−10 VP del playtest valen en todas las divisiones y en qué consisten las recompensas.

Actualizaremos esta guía con cada novedad oficial sobre la clasificatoria.

## Cuándo se abrió la clasificatoria {#cuando}

El 21 de septiembre de 2026, en la publicación sobre la [primera gran actualización de la demo](https://store.steampowered.com/news/app/4429430/view/1844115010502611), Koin Games escribió que activaría "el modo clasificatorio con el inicio del Steam Next Fest, que llegará con recompensas exclusivas de clasificatoria". El 24 de septiembre, el anuncio de la Crimson Cup en el Discord oficial lo repitió ([nuestro artículo](/es/news/crimson-cup-format-check-in#demo-playtest)).

Al final llegó antes: el **15 de octubre de 2026**, con la publicación ["Ranked is here!"](https://store.steampowered.com/news/app/4429430/view/1846651706679257) y la versión 0.7.1 de la demo, cuatro días antes del [Steam Next Fest](https://store.steampowered.com/sale/nextfest) (del 19 al 26 de octubre). Entonces la escalera se detenía en Grandmaster, que seguía cerrada. Todo sobre el festival y la Crimson Cup está en nuestra [guía del Steam Next Fest](/es/guides/steam-next-fest-2026).

El **27 de octubre de 2026** terminó la demo y Origins TCG entró en Acceso anticipado con la versión 0.8 (publicación ["Goodbye Demo, Welcome Early Access"](https://store.steampowered.com/news/app/4429430/view/1847286114049982)): la cuenta, la colección y el progreso de cada jugador pasaron a la nueva versión, y la 0.8 abrió la Grandmaster Division con su clasificación mundial.

## Lo que nos dice la ladder del playtest {#ladder-del-playtest}

Antes de llegar a la demo, la clasificatoria se probó en el playtest cerrado desde mediados de agosto de 2026, y tres notas oficiales de parches la describen:

- **Parche 0.6.1, 14 de agosto de 2026.** La ladder clasificatoria fue la gran novedad de la actualización, y "la división Grandmaster tiene una clasificación mundial" ([notas del parche](https://store.steampowered.com/news/app/4429430/view/1840944183780414)). Un error conocido de esa build: los VP (Puntos de Victoria) se mostraban mal en cuanto un jugador llegaba a Grandmaster.
- **Parche 0.6.2, 21 de agosto de 2026.** La Grandmaster League pasó a mostrar el rango, los VP y la división correctos de cada jugador, y las partidas en sala dejaron de dar VP. Dos errores conocidos de esa build: los VP se ganaban y se perdían bien, pero el +10 y el −10 que acompañan el cambio del total habían desaparecido temporalmente, y al final de una partida en Grandmaster no se veía la variación de VP, aunque los puntos cambiaban ([notas del parche](https://store.steampowered.com/news/app/4429430/view/1841579228669961)).
- **Parche 0.6.3, 27 de agosto de 2026.** En la división más alta, la pantalla de resultados mostraba valores de relleno en lugar de los del jugador; desde entonces la división, el total de VP y la variación de VP se muestran bien, el +10 y el −10 ya no se superponen al total de VP mientras cambia, y al final de cada partida deberían aparecer siempre el resultado, los Puntos de Victoria y el rango ([notas del parche](https://store.steampowered.com/news/app/4429430/view/1842212951301184)).

En conjunto: la ladder está hecha de divisiones, **Grandmaster es la más alta** (el parche 0.6.3 la llama "la división más alta") y tiene una clasificación mundial con un rango para cada jugador, y las partidas clasificatorias mueven tus Puntos de Victoria, con un cambio de +10 o −10 en las notas del playtest (las partidas en sala no, desde el 0.6.2). Las notas citan "Diamond IV" solo como uno de los valores de relleno mostrados por error: no enumeran las divisiones por debajo de Grandmaster. Nuestro resumen del primer parche de la clasificatoria está en [parche 0.6.1: clasificatoria y Grandmaster](/es/news/patch-0-6-1-ranked).

## Clasificatoria y desbloqueo de mazos {#desbloqueos}

En el playtest cerrado, según los jugadores del foro de Steam el 14 de septiembre de 2026, un mazo se desbloqueaba con tres victorias en clasificatoria más una victoria contra un jefe de la IA; un desarrollador respondió que el equipo estudiaba que esas partidas de desbloqueo fueran solo PvE ([nuestro artículo](/es/news/playtest-feedback-deck-unlock)). Con la actualización de la demo del 21 de septiembre, Koin confirmó que todos conservaban el progreso de la demo o del playtest, el que estuviera más avanzado ([nuestro artículo](/es/news/demo-first-big-update#progreso)). El 27 de octubre de 2026, la cuenta, la colección y el progreso de la demo pasaron al Acceso anticipado.

## Dónde jugar a la clasificatoria {#antes-del-festival}

- **Origins TCG** es gratuito en [Steam](https://store.steampowered.com/app/4429430/Origins_TCG/), en Acceso anticipado desde el 27 de octubre de 2026, y la clasificatoria está dentro. La demo ya no existe: se puede desinstalar, porque el progreso pasó a la nueva versión.
- Para preparar mazos: el [deck builder](/es/deck-builder) y [todos los mazos de Origins TCG](/es/decks) publicados por la comunidad, cada uno con el código del juego (OTCG2…) para pegarlo en Origins. Las [15 Legendarias](/es/guides/origins-tcg-legendaries) que los lideran se describen una por una en nuestra guía.
- Para los torneos en Conquest, como la Crimson Cup, que se jugó con tres mazos: [cómo construir los tres mazos](/es/guides/origins-tcg-conquest).

## Qué hará OriginsMeta con la clasificatoria {#originsmeta}

Las finales de la Crimson Cup se jugaron el 25 de octubre de 2026. El 9 de noviembre de 2026 OriginsMeta publicó su primera [tier list](/es/tier-list), de las Legendarias: el win rate del parche actual con las partidas registradas en OriginsMeta Tracker, contando los dos lados de cada partida ([Analytics](/es/analytics)), corregido con la Crimson Cup. Desde el 27 de noviembre de 2026 las cartas base también tienen sus tiers, según el winrate de los mazos que las llevan frente a la media del parche; los mazos llegarán después.

## Lo que aún no sabemos {#lo-que-no-sabemos}

- En qué consisten las recompensas de edición limitada de la primera temporada y a partir de qué rango se consiguen.
- Cuántas divisiones hay y cómo se llaman las que están por debajo de Grandmaster.
- Si una victoria y una derrota valen siempre +10 y −10 VP, como en las notas del playtest, en todas las divisiones.
- Qué pasa con los rangos cuando empieza la temporada siguiente.
- Qué pasa con las divisiones y la clasificación cuando termina una temporada.

## Fuentes {#fuentes}

Las publicaciones oficiales de Koin Games en Steam: [parche 0.6.1](https://store.steampowered.com/news/app/4429430/view/1840944183780414) (14 de agosto de 2026), [parche 0.6.2](https://store.steampowered.com/news/app/4429430/view/1841579228669961) (21 de agosto), [parche 0.6.3](https://store.steampowered.com/news/app/4429430/view/1842212951301184) (27 de agosto), [Big Bob's Playtest Battle](https://store.steampowered.com/news/app/4429430/view/1841579228677617) (25 de agosto), la [primera gran actualización de la demo](https://store.steampowered.com/news/app/4429430/view/1844115010502611) (21 de septiembre), ["Ranked is here!"](https://store.steampowered.com/news/app/4429430/view/1846651706679257) (15 de octubre) y ["Goodbye Demo, Welcome Early Access"](https://store.steampowered.com/news/app/4429430/view/1847286114049982) (27 de octubre de 2026), con las notas de la versión 0.8 publicadas también en el Discord oficial; el anuncio de la Crimson Cup en el Discord oficial (24 de septiembre). Las notas de la versión 0.8, leídas el 28 de octubre de 2026.
`,
  },
  "origins-tcg-conquest": {
    title: "Conquest en Origins TCG: cómo construir tres mazos que cumplan la regla de las cartas únicas",
    metaTitle: "Conquest en Origins TCG: cómo construir tus tres mazos",
    excerpt: "Cómo armar tus tres mazos de Conquest en Origins TCG: cómo se cuentan las cartas únicas, el control del deck builder y mazos reales que cumplen la regla.",
    faq: [
      {
        q: "¿Cómo se cuentan las cartas en común entre dos mazos de Conquest?",
        a: "Se toman las 13 cartas distintas de cada mazo, la Legendaria y las doce cartas base, cada una contada una vez, tenga las copias que tenga: las cartas únicas entre los dos mazos son 13 menos las cartas en común. Con un mínimo de 8 cartas únicas, dos mazos pueden compartir como máximo 5. Es la interpretación de OriginsMeta, porque Koin Games no ha explicado cómo se hace el recuento; la regla está en nuestro artículo sobre las reglas de la Crimson Cup.",
      },
      {
        q: "¿Dos de mis mazos de Conquest pueden tener la misma Legendaria?",
        a: "En Big Bob's Playtest Battle, en agosto, no: cada mazo necesitaba una Legendaria distinta. Para la Crimson Cup, los anuncios del 9 y del 24 de septiembre de 2026 no lo dicen; como en el ban solo ves la Legendaria, nuestro deck builder avisa si dos mazos tienen la misma.",
      },
      {
        q: "¿Las dos copias de una carta cuentan como dos cartas?",
        a: "No en la interpretación de OriginsMeta: una carta cuenta una vez, tenga las copias que tenga, así que cada mazo tiene 13 cartas que comparar, la Legendaria y las doce cartas base.",
      },
      {
        q: "¿Cómo compruebo mis tres mazos?",
        a: "En el deck builder de OriginsMeta, en el modo Torneo (3 mazos): la Comprobación de Conquest cuenta las cartas únicas entre cada par de mazos, enumera las compartidas y avisa si dos mazos tienen la misma Legendaria.",
      },
    ],
    body: `
## En resumen {#en-resumen}

- **Conquest** significa llevar más de un mazo, lo bastante diferentes entre sí, y banear uno de los mazos de tu rival (Koin Games, 25 de agosto de 2026); en Big Bob's Playtest Battle cada mazo necesitaba además una Legendaria distinta.
- En la **Crimson Cup** (del 19 al 25 de octubre de 2026) llevas tres mazos con al menos 8 cartas únicas entre cada par. Las reglas, las fechas, los premios y el check-in están en [nuestro artículo sobre las reglas de la Crimson Cup](/es/news/crimson-cup-format-check-in): esta guía trata de cómo construir los tres mazos.
- Koin no ha explicado cómo se cuentan las cartas únicas. OriginsMeta cuenta cada carta una vez, tenga las copias que tenga, con la Legendaria incluida: así, dos mazos pueden compartir como máximo 5 cartas.
- El [deck builder](/es/deck-builder) lo comprueba todo en su modo "Torneo (3 mazos)".
- Entre los 20 mazos publicados en OriginsMeta hasta las 20:00 (CEST) del 25 de septiembre de 2026, 174 de los 176 pares con Legendarias distintas cumplen la regla; los dos que no la cumplen, ambos con Buff, se quedan a una carta.

## Qué pide Conquest {#el-formato}

Koin Games usó Conquest por primera vez en [Big Bob's Playtest Battle](/es/news/big-bobs-playtest-battle) el 28 de agosto de 2026. El [anuncio en Steam](https://store.steampowered.com/news/app/4429430/view/1841579228677617) del 25 de agosto lo describe así: "tienes que presentar varios mazos antes de que empiece el torneo, que tienen que ser diferentes entre sí, y tienes la oportunidad de banear uno de los mazos de tu rival". Aquella vez cada mazo necesitaba una Legendaria distinta y al menos nueve cartas de diferencia.

Para la Crimson Cup, los anuncios del 9 y del 24 de septiembre de 2026 fijan estas reglas:

- **tres mazos**; los anuncios no dicen si las Legendarias tienen que ser distintas (en Big Bob's tenían que serlo, y en el ban solo ves la Legendaria);
- **al menos 8 cartas únicas** entre cada par de mazos;
- listas ocultas hasta el top 4: cuando baneas uno de los mazos de tu rival solo ves su Legendaria;
- enfrentamientos al mejor de tres y gran final al mejor de cinco; al mejor de cinco no hay ban y tienes que ganar con los tres mazos.

El torneo se jugó en la demo, con su lista de cartas. El 29 de septiembre de 2026 llegó el [parche 0.7](/es/news/patch-0-7), que el equipo llamó el último parche de equilibrio antes del torneo: Bagheera, Mind Palace y Spellbook cuestan uno más y Twister Toss recibió un rework, así que conviene volver a comprobar los mazos armados antes de esa fecha.

## Cómo se cuentan las cartas únicas {#recuento}

Cada mazo tiene **13 cartas distintas**: la Legendaria y doce cartas base, cuya segunda copia añade el propio juego (25 cartas en juego). El anuncio de la Crimson Cup no dice cómo se cuentan las 8 cartas únicas. Esta es la interpretación de OriginsMeta, la que aplican nuestro deck builder y nuestros torneos:

1. cada carta cuenta **una vez**, tenga las copias que tenga;
2. **la Legendaria también cuenta**: dos Legendarias distintas son siempre una carta de diferencia;
3. las cartas únicas entre el mazo A y el mazo B son las cartas de A que B no tiene: **13 menos las cartas compartidas**.

Así que "al menos 8 cartas únicas" significa **como máximo 5 cartas en común** entre dos cualesquiera de tus mazos.

**Un par justo en el límite.** [3 Pigs Mid Range](/es/decks/community/3-pigs-mid-range-6311) (Three Not So Little Pigs) y [On Reveal Mid Range](/es/decks/community/on-reveal-mid-range-772e) (Mulan) comparten cinco cartas: En Passant, Ali Baba, Bagheera, Frog Prince y Ellen Trechend. En juego son diez de las 25 cartas de cada mazo, pero cuentan como cinco: 13 − 5 = **8 cartas únicas**, justo el mínimo. Con una carta más en común, el par ya no cumpliría la regla.

**Un par al que le falta una carta.** [Buff](/es/decks/community/buff-6f60) (Robin Hood) y [FACE IS THE PLACE](/es/decks/community/face-is-the-place-b049) (Legion of the Dead) comparten seis cartas: Musketeer, Defense Matrix, Bagheera, Three Blind Mice, Glinda y Galahad. 13 − 6 = **7**: para llevarlos juntos, una de esas seis tiene que salir de uno de los dos mazos.

Si Koin cuenta de otra forma, por ejemplo copia por copia, los números cambian: actualizaremos esta guía y el deck builder en cuanto se aclare la regla.

## Construye los tres mazos en el deck builder {#deck-builder}

1. Abre el [deck builder](/es/deck-builder) y cambia de "Un solo mazo" a **"Torneo (3 mazos)"**.
2. Los mazos A, B y C tienen cada uno su pestaña. Constrúyelos con las cartas disponibles o pega un código del juego (OTCG2…) en **Importar**: la importación solo cambia el mazo en el que estás.
3. Desde la página de cualquier mazo de la comunidad, **"Abrir en el deck builder"** carga esa lista en el mazo activo y deja los otros dos como estaban: una forma rápida de probar pares de mazos publicados.
4. El recuadro **"Comprobación de Conquest"** muestra, para cada par, cuántas cartas únicas son distintas: en verde con ✓ a partir del mínimo y en rojo con ✗ por debajo. Al pasar el cursor por un número aparecen las cartas en común. El mínimo es 8, el valor de la Crimson Cup, y puedes cambiarlo (Big Bob's Playtest Battle pedía 9). La comprobación también avisa si dos mazos tienen la misma Legendaria.
5. Cuando los tres mazos son válidos y lo bastante distintos, el recuadro dice **OK ✓**. Copia cada mazo con "Copiar código del juego" y pégalo en Origins.

El deck builder guarda los tres mazos en tu navegador mientras trabajas. Los [torneos](/es/tournaments) creados en OriginsMeta también pueden usar Conquest, con 2 a 4 mazos por jugador y un mínimo que elige quien organiza, y el deck builder de cada torneo aplica esas reglas. Las Legendarias entre las que puedes elegir están todas en [nuestra guía de las 15 Legendarias](/es/guides/origins-tcg-legendaries).

La Crimson Cup fue el torneo del Steam Next Fest, y la clasificatoria llegó al juego el 15 de octubre, poco antes del festival: todo sobre el festival está en nuestra [guía del Steam Next Fest](/es/guides/steam-next-fest-2026), y [lo confirmado sobre la clasificatoria](/es/guides/origins-tcg-ranked), en su propia guía.

## Mazos de la comunidad que cumplen la regla, y dos que no {#pares-de-la-comunidad}

A las 20:00 (CEST) del 25 de septiembre de 2026, OriginsMeta tiene 20 mazos publicados, liderados por 10 Legendarias distintas. Eso da 190 pares posibles:

- 14 pares comparten la Legendaria: el deck builder los señala, y en Big Bob's Playtest Battle no habrían podido ir en la misma alineación. A menudo son versiones de una misma lista, como [Healing Healsing](/es/decks/community/healing-healsing-9411), [Cure Control](/es/decks/community/cure-control-b630) y [CONTROL](/es/decks/community/control-2c2b), tres mazos de Van Helsing que comparten 12 de sus 13 cartas;
- de los otros 176, **174 cumplen** la regla de las 8 cartas, y 30 no comparten ninguna carta;
- dos no la cumplen, ambos con 7 y ambos con Buff: Buff y FACE IS THE PLACE, que vimos antes, y Buff y [AGGRO /MIDRANGE PIGS GM](/es/decks/community/aggro-midrange-pigs-gm-6931) (Three Not So Little Pigs), que comparten Bagheera, Mind Palace, Three Blind Mice, Beast, Glinda y Galahad.

Algunos pares con sus números reales:

| Par | Legendarias | Cartas en común | Cartas únicas de diferencia | ¿8 o más? |
| --- | --- | --- | --- | --- |
| [Dracula SUPER FUN](/es/decks/community/dracula-super-fun-d936) + [Qoh](/es/decks/community/qoh-f876) | Dracula, Queen of Hearts | ninguna | 13 | sí |
| [3 Pigs Mid Range](/es/decks/community/3-pigs-mid-range-6311) + [Healing Healsing](/es/decks/community/healing-healsing-9411) | Three Not So Little Pigs, Van Helsing | 1: Ali Baba | 12 | sí |
| [Dorothy Combo](/es/decks/community/dorothy-combo-7503) + [On Reveal Mid Range](/es/decks/community/on-reveal-mid-range-772e) | Dorothy, Mulan | 1: En Passant | 12 | sí |
| Spellcast + [The Trick-or-Treat Legion](/es/decks/community/the-trick-or-treat-legion-72c4) | Merlin, Legion of the Dead | 2: Golden Egg, Impundulu | 11 | sí |
| [King of Value Trade](/es/decks/community/king-of-value-trade-fd14) + [Healing Healsing](/es/decks/community/healing-healsing-9411) | King Arthur, Van Helsing | 4: Shahrazad, Ali Baba, Boitata, Spellbook | 9 | sí |
| [Qoh](/es/decks/community/qoh-f876) + [Value Board](/es/decks/community/value-board-c44a) | Queen of Hearts, Three Not So Little Pigs | 5: Bagheera, Baby Bear, Mind Palace, Ellen Trechend, Cockatrice | 8 | sí, en el límite |
| [Buff](/es/decks/community/buff-6f60) + [FACE IS THE PLACE](/es/decks/community/face-is-the-place-b049) | Robin Hood, Legion of the Dead | 6 | 7 | no |

Nueve pares están justo en 8:

- [3 Pigs Mid Range](/es/decks/community/3-pigs-mid-range-6311) + [On Reveal Mid Range](/es/decks/community/on-reveal-mid-range-772e)
- [AGGRO /MIDRANGE PIGS GM](/es/decks/community/aggro-midrange-pigs-gm-6931) + [FACE IS THE PLACE](/es/decks/community/face-is-the-place-b049)
- [CONTROL](/es/decks/community/control-2c2b) + Spellcast
- [Cure Control](/es/decks/community/cure-control-b630) + [Glinda Reborn](/es/decks/community/glinda-reborn-2d6d)
- [Cure Control](/es/decks/community/cure-control-b630) + Spellcast
- [FACE IS THE PLACE](/es/decks/community/face-is-the-place-b049) + [Glinda Reborn](/es/decks/community/glinda-reborn-2d6d)
- [Healing Healsing](/es/decks/community/healing-healsing-9411) + Spellcast
- [Qoh](/es/decks/community/qoh-f876) + [Value Board](/es/decks/community/value-board-c44a)
- [Qoh](/es/decks/community/qoh-f876) + [VALUE MAXXING](/es/decks/community/value-maxxing-739d)

De los 1140 tríos posibles de mazos publicados, 867 tienen tres Legendarias distintas y cumplen la regla en los tres pares.

Son recuentos, no consejos: dicen qué mazos pueden ir juntos según la regla, no qué alineación gana. Cómo se juega cada mazo está en su página, en la guía de su autor.

## Lo que aún no sabemos {#lo-que-no-sabemos}

- Cómo cuenta Koin las 8 cartas únicas: el anuncio del 24 de septiembre no lo dice.
- Si los tres mazos de la Crimson Cup tienen que tener Legendarias distintas: los anuncios no lo dicen.
- La lista de cartas definitiva: la provisional está en el juego desde el 21 de septiembre. El parche 0.7 del 29 de septiembre es, en palabras del equipo, el último parche de equilibrio antes del torneo, pero sus notas no dicen si la lista es definitiva.

## Fuentes {#fuentes}

Las publicaciones de Koin Games en Steam del [25 de agosto](https://store.steampowered.com/news/app/4429430/view/1841579228677617) (Big Bob's Playtest Battle), del [9 de septiembre de 2026](https://store.steampowered.com/news/app/4429430/view/1843481262690278) (el torneo del Steam Next Fest) y del [29 de septiembre de 2026](https://store.steampowered.com/news/app/4429430/view/1844751498235283) (el parche 0.7), el anuncio de la Crimson Cup en el Discord oficial (24 de septiembre) y los mazos publicados en OriginsMeta hasta las 20:00 (CEST) del 25 de septiembre de 2026, contados con la misma función que usa el deck builder.
`,
  },
  "origins-tcg-locations": {
    title: "Ubicaciones de Origins TCG: cómo los tres carriles cambian cada partida",
    metaTitle: "Las ubicaciones de Origins TCG, explicadas",
    excerpt: "Las ubicaciones son el tercer jugador en la mesa: duplican el daño, cambian los costes y mueven a tus personajes. Cómo funcionan, cuáles deciden partidas y cómo construir con ellas en mente.",
    faq: [
      {
        q: "¿Cuántas ubicaciones hay en Origins TCG?",
        a: "OriginsMeta ha registrado 71 hasta ahora, todavía no verificadas una por una en el juego. La página oficial de Steam dice que el juego las saca de un conjunto de más de cien ubicaciones.",
      },
      {
        q: "¿Cuándo se ven las ubicaciones de una partida?",
        a: "Una por ronda durante las tres primeras rondas: la primera se conoce desde el principio, la segunda llega en la segunda ronda y la tercera en la tercera. A partir de la cuarta ronda se juega con todo el tablero a la vista.",
      },
      {
        q: "¿Una ubicación afecta a los dos jugadores?",
        a: "Sí. Una ubicación es una regla de ese carril, no una ventaja para quien llega primero: Amplifying Amphitheatre duplica tu daño y también el del rival.",
      },
      {
        q: "¿Dónde puedo ver la lista completa?",
        a: "En la página de ubicaciones de OriginsMeta, con búsqueda, filtros por tipo de efecto y enlaces a las cartas que invocan algunas de ellas.",
      },
    ],
    body: `
## Por qué las ubicaciones importan más de lo que parece

Origins TCG se juega en **tres ubicaciones**, y cada una trae una regla que se aplica a ese carril durante toda la partida. Es la parte del juego que una lista de mazo no puede controlar: dos jugadores pueden sentarse con las mismas veinticinco cartas y encontrarse con dos partidas completamente distintas, porque un tablero duplica el daño y el otro hace que todo cueste uno menos.

Hasta ahora hemos registrado **71 ubicaciones**. La [página oficial de Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) dice que el juego las saca "from a pool of 100+ rotating locations that reshape the board and demand a unique strategy". La lista completa con todos los efectos está en la [página de ubicaciones](/es/locations), con búsqueda y filtros; esta guía trata de qué hacer con ellas.

## Cómo llegan

Las tres ubicaciones se revelan **una por ronda durante las tres primeras rondas**. La primera está en la mesa desde el principio, la segunda aparece en la segunda ronda y la tercera en la tercera. A partir de la cuarta ronda ya no queda nada oculto y juegas en un tablero que ves entero.

Ese calendario es la razón por la que las primeras rondas no son solo una cuestión de curva: en la primera ronda estás comprometiendo cartas en un carril cuyos dos vecinos todavía no conoces. Guardar un personaje una ronda para ver dónde encaja suele valer más que jugarlo en curva en el carril equivocado.

## Con qué frecuencia aparecen

Desde el [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026, cada ubicación tiene una rareza: común, rara, muy rara o ultra rara. La rareza decide con qué frecuencia aparece una ubicación. El equipo lo explica así: las conocidas saldrán en la mayoría de las partidas, y algunas solo muy de vez en cuando. Las notas del parche no dicen qué rareza tiene cada ubicación: la añadiremos a la [página de ubicaciones](/es/locations) en cuanto la conozcamos.

## Las familias de efectos

En nuestra lista, las ubicaciones están agrupadas según lo que le hacen a la partida, y vale la pena conocer los grupos porque piden respuestas distintas.

- **Daño.** Amplifying Amphitheatre duplica todo el daño allí, Burnturn Arena desgasta a cada personaje después del combate y Soul Artillery golpea las dos barreras cada vez que algo muere. Los cuerpos pequeños dejan de estar a salvo.
- **Maná y costes.** Gold Spinning Wheel les resta uno a los hechizos, Castle in the Clouds solo a las cartas que cuestan siete o más, Treasurer's Office suma uno y Mana Battery te deja conservar lo que no gastaste. Son las que deciden quién se adelanta en tempo.
- **Robo y descarte.** The Sultan's Court te da cada ronda una carta que tienes que gastar, Knowledge Vault premia a quien llena primero el carril, Junkyard le quita una a cada jugador y Nostradamus' Call destruye los dos mazos al inicio de la sexta ronda.
- **Movimiento.** Conveyor Belt mueve a todos a la derecha después del combate, Ballroom devuelve a la mano un personaje al azar, Open Meadow otorga Mover (Move) y Wonderland hace Movibles (Movable) a los personajes que están allí.
- **Invocaciones y copias.** Cloning Lab llena tus espacios con copias de lo que acabas de jugar, Reflecting Pool lo copia en otra ubicación, Sherwood Forest no deja de producir [Merry Man](/es/cards/merry-man) y Hundred Acre Woods pone un [Christopher Robin](/es/cards/christopher-robin) en cada lado.
- **Palabras clave otorgadas.** Stomping Grounds da Arrollar (Trample), The Colosseum Ataque doble (Double Attack), Windmill Ridge Defensor (Defender), Poison Grounds da Toque mortal (Deathtouch) a los personajes Evil y Blessed Grounds da Escudo (Shield) a los Good.
- **Habilidades.** Mirror Dimension repite las habilidades Al revelar (On Reveal), Burial Grounds repite las Al morir (On Death) y Anti-Magic Vault elimina por completo las habilidades.
- **Destrucción y barreras.** The Gallows destruye a un enemigo al azar allí cuando llega un aliado, The Hill mata después del combate a todos menos a los que tienen el poder más alto, Wall of Dumpty se come el primer personaje que juegas y Broken Gate hace que las barreras vuelvan con 10 de salud en lugar de 40.

## Las ubicaciones que deciden partidas

Algunas conviene reconocerlas en cuanto aparecen, porque cambian lo que deberías hacer con tu mano.

- **Cloning Lab.** Lo que juegues allí se copia en tus espacios libres de ese carril. Un cuerpo barato con una buena habilidad Al revelar se convierte en tres, y el carril se decide en un turno.
- **Mirror Dimension.** Cada habilidad Al revelar se activa dos veces. Hace por un carril entero lo que [Mulan](/es/cards/mulan) hace por un mazo, y se acumula con ella.
- **The Gallows.** Todo lo que entra en juego allí destruye a un enemigo al azar en esa ubicación. Convierte tu personaje más barato en una eliminación y castiga a quien se compromete primero.
- **Anti-Magic Vault.** Los personajes pierden todas sus habilidades. Un mazo construido sobre activaciones no tiene nada que hacer allí; un mazo de cuerpos simples, de repente, está como en casa.
- **Amplifying Amphitheatre.** Todo el daño se duplica, en ambos sentidos. Una carta de cierre con Arrollar como [Ellen Trechend](/es/cards/ellen-trechend) termina la partida atravesando la barrera; la del rival, también.
- **Nostradamus' Call.** Los dos mazos se destruyen al inicio de la sexta ronda. Sea cual sea tu plan, tiene que estar cumplido en la quinta.

## Construir teniendo en cuenta las ubicaciones

No puedes elegir el tablero, pero sí construir un mazo que rara vez se quede indefenso en él.

1. **No lo apuestes todo a una sola activación.** Un mazo que solo funciona con habilidades Al revelar es un mazo que pierde un carril ante Anti-Magic Vault. Ten algunas cartas que funcionen bien como simples cuerpos.
2. **Lleva una carta de alcance.** Las ubicaciones que golpean barreras (Overloaded Circuit, "Human" Cannon, Soul Artillery) premian a los mazos capaces de cerrar un carril a distancia en lugar de desgastarlo.
3. **Los personajes baratos son los que más ganan.** Cada ubicación que otorga una palabra clave o copia un cuerpo rinde más en una carta de coste dos que en una de coste siete: la ubicación hace la parte cara.
4. **Cuidado con los carriles que castigan a quien se compromete.** Wall of Dumpty y The Gallows castigan al jugador que llena primero un carril. Ante un tablero desconocido, la segunda carta en un carril suele ser más segura que la primera.

## Lo que todavía queremos comprobar

Los efectos que cambió la [actualización 0.9](/es/news/patch-notes-0-9) del 8 de diciembre de 2026 están al día en esta guía; sus ubicaciones nuevas están en nuestra lista, junto con las cinco que añadió el [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026: Enchanted Forest, Midnight Belltower, Nottingham Battlements, Royal Rose Garden y Wolf's Doorstep. Desde la 0.9.1, las habilidades perdidas en Anti-Magic Vault se pierden para siempre. Desde la 0.9, Training Dojo está fuera de las ubicaciones de clasificatoria y torneos.

Esta lista recoge las 71 ubicaciones que hemos registrado hasta ahora. Todavía no hemos revisado las ubicaciones una por una dentro del juego, como hicimos con las 122 cartas el 22 de septiembre de 2026: cuando lo hagamos, la [página de ubicaciones](/es/locations) lo indicará, con la fecha y el recuento.
`,
  },
  "on-reveal-midrange-guide": {
    title: "On Reveal Mid Range: cómo se juega el mazo midrange de Mulan",
    metaTitle: "Guía del mazo de Mulan: On Reveal Mid Range",
    excerpt: "Plan de juego, mulligan y ronda a ronda de On Reveal Mid Range, mazo de Mulan que repite habilidades Al revelar, para clasificatoria, competitivo y torneos.",
    faq: [
      {
        q: "¿Qué hace Mulan en este mazo?",
        a: "Mulan es un 2/4 de coste 4 con Ataque doble y, cuando se activa la habilidad Al revelar de un aliado, la repite. Nueve cartas de la lista tienen una habilidad Al revelar, así que convierte cada una de ellas en dos.",
      },
      {
        q: "¿Qué conservas en el mulligan?",
        a: "Una curva que llegue a Mulan en la cuarta ronda: Bagheera en un espacio central, Baby Bear y luego Black Knight o Frog Prince. Vale la pena conservar a Mary cuando esperas una partida larga.",
      },
      {
        q: "¿Qué habilidad Al revelar gana más con Mulan?",
        a: "Mowgli, de coste 6, cuya habilidad Al revelar invoca un Baloo 6/6 en otra ubicación al azar: repetida, pone dos Baloo en el tablero. Ellen Trechend y Fairy Godmother también rinden el doble.",
      },
      {
        q: "¿Cómo pruebo el mazo?",
        a: "Abre la página del mazo en OriginsMeta y usa “Abrir en el deck builder”, o “Copiar código del juego” para pegar el código (OTCG2…) en Origins.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**On Reveal Mid Range** es una lista **midrange** liderada por [Mulan](/es/cards/mulan), publicada en OriginsMeta el 22 de septiembre de 2026 por [Davdas](/es/authors/davdas), miembro del staff del sitio, y etiquetada para **clasificatoria**, **competitivo** y **torneos**. La idea es la que el autor expone en la [página del mazo](/es/decks/community/on-reveal-mid-range-772e): Mulan "permite aprovechar al máximo las habilidades Al revelar", y la lista está construida para tener en cada ronda una que valga la pena repetir. Aguanta contra un mazo agresivo y presiona a un mazo de control, porque las mismas cartas compran tiempo y construyen tablero.

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias cada una. Las estadísticas son las [comprobadas carta por carta en el juego](/es/deck-builder) el 22 de septiembre de 2026, con el nuevo coste de Bagheera del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre.

| Carta | Coste | Qué hace |
| --- | --- | --- |
| [Mulan](/es/cards/mulan) ★ | 4 | 2/4, Ataque doble; cuando se activa una habilidad Al revelar de un aliado, se repite |
| [Bagheera](/es/cards/bagheera) | 2 | 1/1; Al revelar en un espacio central obtiene +2⚔️/+2❤️ |
| [Baby Bear](/es/cards/baby-bear) | 3 | 1/1; devuelve 1 de daño cuando un enemigo daña tu barrera aquí, y al morir añade un Papa Bear 4/4 a tu mano |
| [Mary](/es/cards/mary) | 3 | 1/1; Al revelar añade un Little Lamb a la mano, al morir tus Lamb obtienen +3⚔️/+3❤️ de forma permanente |
| [Black Knight](/es/cards/black-knight) | 3 | 2/2; Al revelar inflige 2 de daño al enemigo que tiene enfrente |
| [Frog Prince](/es/cards/frog-prince) | 3 | 2/2; Al revelar, +3⚔️ o +3❤️, a tu elección |
| [Ali Baba](/es/cards/ali-baba) | 3 | 2/2; roba una carta cada vez que daña una barrera del rival |
| [White Queen](/es/cards/white-queen) | 4 | 3/3; Al revelar devuelve CUALQUIER personaje a la mano de su dueño |
| [Fairy Godmother](/es/cards/fairy-godmother) | 5 | 3/3; Al revelar da +3⚔️/+3❤️ a otro aliado |
| [Mowgli](/es/cards/mowgli) | 6 | 2/2; Al revelar invoca a Baloo (6/6) en otra ubicación al azar |
| [Ellen Trechend](/es/cards/ellen-trechend) | 8 | Arrollar; Al revelar obtiene +3⚔️/+3❤️ por cada carta enemiga en su ubicación |
| [Bullseye](/es/cards/bullseye) | 1 | Hechizo: 3 de daño a CUALQUIER personaje |
| [En Passant](/es/cards/en-passant) | 3 | Hechizo: mueve a un aliado e inflige daño igual a su Poder al personaje que tiene enfrente |

Diez unidades y dos hechizos; nueve de estas cartas llevan una habilidad Al revelar. Ese es todo el sentido del mazo: Mulan no es una carta de cierre, es un multiplicador.

## Cómo gana el mazo

Mulan repite la habilidad Al revelar de un aliado, así que cada carta jugada después de ella vale el doble. Las tres mejores copias:

- **Mowgli** cuesta seis e invoca un Baloo 6/6 en otra ubicación al azar. Repetido, son dos Baloo: una sola carta que llena dos carriles que no estabas disputando.
- **Ellen Trechend** crece +3⚔️/+3❤️ por cada carta enemiga en su ubicación, y tiene Arrollar. En un carril concurrido ya es una amenaza por sí sola; con la repetición, el buff se aplica dos veces antes del combate.
- **Fairy Godmother** da +3⚔️/+3❤️ a otro aliado. Las dos activaciones pueden ir al mismo cuerpo o repartirse entre dos, según lo que el rival pueda eliminar.

Mulan también tiene **Ataque doble**, así que su propio cuerpo 2/4 intercambia mejor de lo que parece sobre el papel.

## Mulligan

Busca una curva que te lleve a Mulan en la cuarta ronda sin quedarte atrás: **Bagheera** en un espacio central (un 3/3 por un maná), luego **Baby Bear** y luego **Black Knight** o **Frog Prince**. Conserva a **Mary** cuando esperes una partida larga: el Lamb que añade a tu mano es un cuerpo barato y, si Mary muere, los Lamb que ya has jugado crecen de forma permanente.

## Ronda a ronda

1. **Rondas 1–3: ocupar espacio sin sobreextenderse.** Bagheera en el centro, Baby Bear donde esperes los primeros ataques, Black Knight frente a algo que quieras ver muerto. Una carta por carril basta: el mazo quiere un tablero igualado, no lleno, cuando llegue Mulan.
2. **Ronda 4: Mulan.** A partir de aquí, el orden de tus jugadas importa más que las cartas. Pregúntate en cada ronda qué habilidad Al revelar vale la pena duplicar, y juega esa carta en la ubicación de Mulan.
3. **Rondas 5–6: las cartas de valor.** Fairy Godmother y luego Mowgli en la sexta. White Queen es la carta de respuesta de la lista: devuelve CUALQUIER personaje a la mano de su dueño, así que puede quitar de en medio una carta de cierre en la misma ronda en que llega, o recoger a tu propia Mary para volver a jugarla.
4. **Rondas 7–8: cierre.** Ellen Trechend en el carril que el rival ha llenado; En Passant para mover a un aliado, golpear lo que tiene enfrente y abrir camino al daño de Arrollar.

## Cómo jugar las cartas que compran tiempo

El autor dice que **White Queen, Mary y En Passant** son las cartas "que te hacen ganar tiempo", y son lo que permite al mazo sobrevivir a un inicio agresivo. White Queen no es una eliminación: el personaje vuelve a la mano de su dueño y puede volver a jugarse, así que úsala sobre algo caro o sobre un cuerpo ya potenciado. En Passant es eliminación y reposicionamiento a la vez, y es la respuesta a un bloqueador plantado delante de tu mejor carta.

## Matchups

Los datos de la clasificatoria no son públicos, así que lo que sigue es la lectura que hace OriginsMeta de las listas, no un win rate.

- **Contra mazos agresivos.** Baby Bear y Frog Prince jugado como 2/5 aguantan los carriles; Bullseye se encarga de los cuerpos de tres de Salud por un maná. No gastes White Queen pronto: la querrás para la primera amenaza grande.
- **Contra mazos de control.** Ali Baba es la carta que mantiene tu mano llena mientras presionas una barrera. No lo comprometas todo en una sola ubicación: una limpieza del tablero a la que respondes con un solo Mowgli es un vuelco que puedes permitirte; una mano vacía, no.
- **Contra otras listas midrange.** El mazo juega al mismo juego que [3 Pigs Mid Range](/es/decks/community/3-pigs-mid-range-6311) y [King of Value Trade](/es/decks/community/king-of-value-trade-fd14): gana quien le saca más a cada carta. Duplicar una habilidad Al revelar es exactamente eso, así que protege a Mulan y juega las cartas baratas con habilidad Al revelar antes que ella solo cuando no tengas más remedio.

## Los puntos débiles, en palabras del autor

La página del mazo enumera dos: **una buena curva suele ser esencial** y **puedes quedarte sin respuestas**. Los dos tienen el mismo origen: el mazo no tiene eliminación masiva y solo lleva dos hechizos. Si tienes que elegir entre usar una carta ahora y guardarla para duplicarla más tarde, úsala ahora: Mulan repite lo que juegas, no recupera nada.

## Adónde ir ahora

- La [página del mazo](/es/decks/community/on-reveal-mid-range-772e) tiene la lista con los gráficos de curva de maná y de sagas, las notas del autor, “Abrir en el deck builder” y el código del juego para pegar en Origins.
- Las estadísticas de las cartas son las del [parche 0.7 del 29 de septiembre de 2026](/es/news/patch-0-7), que subió el coste de Bagheera de uno a dos de maná; cada página de carta tiene su propio historial de cambios de equilibrio. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "king-of-value-trade-guide": {
    title: "King of Value Trade: cómo se juega el mazo midrange de King Arthur",
    metaTitle: "Guía del King of Value Trade de King Arthur",
    excerpt: "Plan de juego, mulligan y ronda a ronda de King of Value Trade, el mazo midrange de King Arthur construido para ganar cada intercambio dos cartas por una.",
    faq: [
      {
        q: "¿Qué es un intercambio de valor en Origins TCG?",
        a: "Hacer que una de tus cartas responda a dos del rival, o cambiar una carta barata por una cara. Este mazo está construido en torno a esa idea: Escudo, Primer golpe y los buffs hacen que tus personajes sobrevivan al combate que ganan.",
      },
      {
        q: "¿Qué conservas en el mulligan?",
        a: "Bagheera y Roo, que son sólidos en curva, y Musketeer y Shield Maiden para las primeras rondas. Contra mazos agresivos conserva a Cowardly Lion; contra control, a Ali Baba.",
      },
      {
        q: "¿Sigue siendo bueno Roo tras el parche 0.9.1?",
        a: "Sí, pero es más fácil de eliminar: el parche 0.9.1 del 16 de diciembre de 2026 lo devolvió de 2/4 a 2/3, las estadísticas que tenía antes del parche del 21 de septiembre. Sigue costando dos de maná y mantiene la palabra clave Mover.",
      },
      {
        q: "¿Spellbook es imprescindible?",
        a: "No. Añade un hechizo al azar cada ronda para tener combustible e imprevisibilidad, pero la página del mazo dice que la lista puede ganar sin él.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**King of Value Trade** es una lista **midrange** liderada por [King Arthur](/es/cards/king-arthur), publicada en OriginsMeta el 22 de septiembre de 2026 por [Davdas](/es/authors/davdas), miembro del staff del sitio, y etiquetada para **clasificatoria**. El nombre dice el plan: "casi todas las piezas quieren hacer un dos por uno", es decir, responder a dos cartas del rival con una tuya. Hazlo con la suficiente frecuencia y el tablero pasa a ser tuyo por sí solo, sin necesidad de un único gran turno de cierre.

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias cada una.

| Carta | Coste | Qué hace |
| --- | --- | --- |
| [King Arthur](/es/cards/king-arthur) ★ | 7 | 7/7 con Escudo; Al revelar da Escudo a tus personajes Good |
| [Bagheera](/es/cards/bagheera) | 2 | 1/1; Al revelar en un espacio central obtiene +2⚔️/+2❤️ |
| [Musketeer](/es/cards/musketeer) | 2 | 2/1 con Primer golpe |
| [Roo](/es/cards/roo) | 2 | 2/3 con Mover |
| [Shahrazad](/es/cards/shahrazad) | 2 | 1/5; cura 1 de daño a tu barrera aquí cada vez que una carta entra en tu mano |
| [Shield Maiden](/es/cards/shield-maiden) | 3 | 3/1 con Escudo |
| [Dark Omen](/es/cards/dark-omen) | 3 | Hechizo: destruye a CUALQUIER personaje |
| [Cowardly Lion](/es/cards/cowardly-lion) | 3 | 2/5 con Defensor |
| [Ali Baba](/es/cards/ali-baba) | 3 | 2/2; roba una carta cada vez que daña una barrera del rival |
| [Spellbook](/es/cards/spellbook) | 4 | Hechizo: a partir de ahora, un hechizo al azar en la mano cada ronda, que se descarta antes del combate |
| [Lancelot](/es/cards/lancelot) | 4 | 4/4; cada aliado Good que entra en juego en su ubicación obtiene +2⚔️/+2❤️ |
| [Fairy Godmother](/es/cards/fairy-godmother) | 5 | 3/3; Al revelar da +3⚔️/+3❤️ a otro aliado |
| [Boitata](/es/cards/boitata) | 5 | 5/5; el daño de hechizos y habilidades dirigido a tus barreras golpea en su lugar la barrera del rival de esa ubicación |

Diez unidades y dos hechizos, y diez de las trece cartas son personajes Good: no es casualidad, es lo que hace que la Legendaria valga sus siete de maná.

## Cómo gana el mazo

Tres palabras clave hacen el trabajo.

- **Escudo** absorbe el primer daño. King Arthur se lo da a todos tus personajes Good a la vez, y [Shield Maiden](/es/cards/shield-maiden) trae el suyo propio: un 3/1 con Escudo intercambia con un 3/3 y se queda en el tablero.
- **Primer golpe** en [Musketeer](/es/cards/musketeer) significa que el enemigo recibe el daño antes de poder responder: dos de maná que eliminan un cuerpo más grande.
- **Los buffs** de [Lancelot](/es/cards/lancelot) y [Fairy Godmother](/es/cards/fairy-godmother) convierten un combate igualado en uno desigual. Lancelot potencia a cada aliado Good que entra en juego en su ubicación, desde la [actualización 0.9](/es/news/patch-notes-0-9) también si es invocado, así que te premia por seguir reforzando el carril en lugar de dispersarte.

[Ali Baba](/es/cards/ali-baba) es el motor: cada vez que daña una barrera, robas. [Shahrazad](/es/cards/shahrazad) es la otra mitad de la misma idea: cura un punto de daño a tu barrera en su ubicación cada vez que una carta entra en tu mano, así que robar te mantiene con vida además de por delante.

## Mulligan

**Bagheera es imprescindible**, y **Roo** sigue siendo una buena jugada para las primeras rondas, aunque el [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) lo devolvió de 2/4 a 2/3 y ahora sobrevive a menos intercambios. **Musketeer** y **Shield Maiden** te ponen por delante en la segunda y la tercera ronda. Contra un mazo agresivo conserva a **Cowardly Lion**, cuyo Defensor aguanta el carril; contra un mazo de control conserva a **Ali Baba**, que convierte un golpe libre a la barrera en cartas. Si esperas una partida larga, conservar **Spellbook** es una decisión razonable.

## Ronda a ronda

1. **Rondas 1–3: intercambiar con ventaja.** Bagheera en el centro, Musketeer frente a un cuerpo de 1 o 2 de Salud, Roo donde quizá quieras moverlo más tarde. Cada combate que puedas ganar sin perder el cuerpo es una carta ganada.
2. **Rondas 4–5: sostener un carril.** Lancelot, y luego juega los personajes Good en su ubicación: cada uno llega +2⚔️/+2❤️ más grande de lo que debería. Boitata en la quinta es un 5/5 que además devuelve contra las barreras del rival el daño de los hechizos enemigos dirigido a las tuyas.
3. **Rondas 6–7: la Legendaria.** King Arthur es un 7/7 con Escudo, y su habilidad Al revelar da Escudo a todo lo Good que ya tengas en el tablero. No lo juegues con el tablero vacío: el valor está en los Escudos, no en el cuerpo.
4. **Dark Omen, cuando importe.** Tres de maná para destruir a CUALQUIER personaje es la respuesta a esa carta que no puedes vencer en combate: un cuerpo potenciado, un Defensor en el carril equivocado, una Legendaria enemiga.

## Dos notas del autor

- **Fairy Godmother no es solo una carta de cierre.** La página del mazo señala que también puede proteger a Ali Baba, Shahrazad o Cowardly Lion: +3❤️ en el cuerpo adecuado significa que el motor sobrevive otra ronda.
- **Dark Omen tiene que ser preciso.** Con dos copias y ninguna otra eliminación, gastar una en el objetivo equivocado deja viva la amenaza real.

## Matchups

Los datos de la clasificatoria no son públicos, así que esta es la lectura que hace OriginsMeta de las listas, no un win rate.

- **Contra mazos agresivos.** Cowardly Lion y Shahrazad juntos son la red de seguridad: el Defensor recibe los golpes y la curación repone el daño que llega a la barrera. No cambies pronto Shield Maiden por un cuerpo de 1 de Salud si viene uno más grande.
- **Contra mazos de control.** Ali Baba, y luego el segundo. La página del mazo lo deja claro: la lista quiere seguir robando mientras el rival busca respuestas. Guarda Dark Omen para la carta que cierra su partida, no para lo primero que juegue.
- **Contra mazos que dañan tus barreras con hechizos** ([Healing Healsing](/es/decks/community/healing-healsing-9411) y otras listas con Boitata). Quien coloca primero a Boitata le da la vuelta a ese daño: con dos copias en la lista, vale la pena guardar una en lugar de perder las dos en el mismo combate.

## Los puntos débiles, en palabras del autor

La página del mazo enumera tres: **ninguna eliminación de área**, **Dark Omen debe usarse con precisión** y **hay que leer el plan del rival**. Los dos primeros se derivan de la lista: aparte de Dark Omen no hay nada que elimine directamente a un personaje, así que un tablero que dejas crecer se queda grande. El tercero es la parte honesta: este mazo construye su valor intercambio a intercambio, y cada intercambio es una decisión.

## Adónde ir ahora

- La [página del mazo](/es/decks/community/king-of-value-trade-fd14) tiene la lista completa con los gráficos, las notas del autor, “Abrir en el deck builder” y el código del juego (OTCG2…).
- Las estadísticas de las cartas son las del [parche 0.7 del 29 de septiembre de 2026](/es/news/patch-0-7), que subió el coste de Bagheera a dos de maná y el de Spellbook a cuatro; los hechizos que añade Spellbook ya no pueden ser Spellbook. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "dorothy-combo-guide": {
    title: "Dorothy Combo: cómo se juega el mazo move tras el parche del 21 de septiembre",
    metaTitle: "Guía del mazo de Dorothy: Dorothy Combo",
    excerpt: "El mazo move reconstruido en torno a los buffs del 21 de septiembre: cómo crece Dorothy, qué combos buscar, el mulligan y lo que la lista aún no puede hacer.",
    faq: [
      {
        q: "¿Cómo crece Dorothy?",
        a: "Dorothy puede moverse cada ronda y tiene +1⚔️/+1❤️ por cada vez que un aliado se ha movido en esta partida. El contador abarca toda la partida, no la ronda, así que cada movimiento que hagas, en cualquier lugar, la hace más grande.",
      },
      {
        q: "¿Qué combos de movimiento busca el mazo?",
        a: "Card Soldier, que después de moverse invoca una copia de sí mismo en su espacio anterior; Pegasus, que después de moverse duplica su Poder; y Magic Carpet, que al revelarse mueve a tus otros aliados un espacio a la izquierda o a la derecha.",
      },
      {
        q: "¿Es un mazo competitivo?",
        a: "El autor lo presenta como un mazo fun y de clasificatoria, y dice claramente que probablemente aún no está al nivel de los top tier, pero que tras los buffs del 21 de septiembre algo se está moviendo.",
      },
      {
        q: "¿Cómo pruebo el mazo?",
        a: "Abre la página del mazo en OriginsMeta y usa “Abrir en el deck builder”, o copia el código del juego (OTCG2…) en Origins.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**Dorothy Combo** es una lista **combo** liderada por [Dorothy](/es/cards/dorothy), publicada en OriginsMeta el 22 de septiembre de 2026 por [Davdas](/es/authors/davdas), miembro del staff del sitio, y etiquetada para **clasificatoria** y **fun**. Es el mazo move, reconstruido tras el [parche del 21 de septiembre de 2026](/es/news/demo-patch-notes-0921), que potenció, entre otras, a Dorothy, [Roo](/es/cards/roo) y [Magic Carpet](/es/cards/magic-carpet). La valoración del autor está en la [página del mazo](/es/decks/community/dorothy-combo-7503) y la mantenemos tal cual: probablemente todavía no es una lista top tier, pero algo se está moviendo.

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias cada una.

| Carta | Coste | Qué hace |
| --- | --- | --- |
| [Dorothy](/es/cards/dorothy) ★ | 4 | 3/3; puede moverse cada ronda y obtiene +1⚔️/+1❤️ por cada vez que un aliado se ha movido en esta partida |
| [Twister Toss](/es/cards/twister-toss) | 1 | Hechizo: mueve a un aliado a cualquier espacio; si ya hay otra carta allí, las dos intercambian sus posiciones |
| [Card Soldier](/es/cards/card-soldier) | 2 | 3/1; después de moverse, invoca una copia de sí mismo en su espacio anterior |
| [Roo](/es/cards/roo) | 2 | 2/3 con Mover |
| [Basilisk](/es/cards/basilisk) | 2 | 1/2 con Toque mortal |
| [Pegasus](/es/cards/pegasus) | 3 | 2/4; después de moverse, duplica su Poder |
| [Flying Monkey](/es/cards/flying-monkey) | 3 | 4/1; Al revelar mueve a CUALQUIER otro personaje a un espacio al azar de aquí |
| [Wicked Witch of the West](/es/cards/wicked-witch-of-the-west) | 3 | 1/5; cuando sobrevive al daño, añade un Flying Monkey a tu mano y se mueve un espacio a la izquierda |
| [Kanga](/es/cards/kanga) | 3 | 2/4; antes del combate, los aliados que se movieron en esta ronda obtienen +1⚔️/+1❤️ |
| [En Passant](/es/cards/en-passant) | 3 | Hechizo: mueve a un aliado e inflige daño igual a su Poder al personaje que tiene enfrente |
| [Spellbook](/es/cards/spellbook) | 4 | Hechizo: a partir de ahora, un hechizo al azar en la mano cada ronda, que se descarta antes del combate |
| [Magic Carpet](/es/cards/magic-carpet) | 4 | 4/4; Al revelar mueve a tus otros aliados un espacio a la izquierda, o un espacio a la derecha |
| [Hare](/es/cards/hare) | 4 | 4/1 con Primer golpe y Mover |

Nueve unidades y tres hechizos, y casi todo o se mueve o premia un movimiento.

## Cómo gana el mazo

Dorothy es un 3/3 que cuenta: **+1⚔️/+1❤️ por cada vez que un aliado se ha movido en esta partida**. El contador no se reinicia y cuenta los movimientos en cualquier parte del tablero, así que un hechizo barato como [Twister Toss](/es/cards/twister-toss) nunca se desperdicia: es un maná por un punto permanente en tu Legendaria. Jugada en la quinta ronda después de unos cuantos movimientos, Dorothy llega como un cuerpo de verdad y sigue creciendo en cada ronda posterior, porque se mueve ella misma.

Tres combos son la razón de ser de la lista:

1. **Card Soldier más cualquier movimiento.** Un 3/1 por dos de maná que deja una copia de sí mismo cada vez que se mueve: con Twister Toss o Magic Carpet llena un carril por sí solo.
2. **Pegasus más cualquier movimiento.** Después de moverse duplica su Poder: el 2/4 se convierte en 4/4, y con el +1⚔️ de Kanga antes del combate es un cuerpo de 5 de Poder que el rival había valorado en tres de maná.
3. **Magic Carpet como motor.** Mueve a *todos* tus otros aliados un espacio, en la dirección que elijas: una carta, varias activaciones (una copia de Card Soldier, un Pegasus duplicado, puntos para Dorothy y el buff de Kanga sobre todo lo que se movió).

## Mulligan

El autor no deja ninguna nota sobre el mulligan, así que esta es la lectura de OriginsMeta. Conserva los habilitadores de movimiento baratos, **Twister Toss** y **Roo**, y uno de los dos cuerpos que te recompensan por moverte, **Card Soldier** o **Pegasus**. Magic Carpet es la carta que quieres en la cuarta ronda, no en la mano inicial. Sin ninguna carta barata, una mano que empieza en la tercera ronda es demasiado lenta para un mazo que quiere el contador en marcha desde la primera ronda.

## Ronda a ronda

1. **Rondas 1–2: poner en marcha el contador.** Card Soldier o Roo, y luego Twister Toss sobre él. Cada movimiento es un punto permanente para Dorothy, aunque el tablero parezca tranquilo.
2. **Ronda 3: elegir el carril.** Pegasus, la Witch o Kanga. [Wicked Witch of the West](/es/cards/wicked-witch-of-the-west) es la que genera por sí sola: un 1/5 que sobrevive a la mayoría de los golpes y, cada vez que lo hace, te da un Flying Monkey en la mano y se mueve un espacio a la izquierda: otro punto para Dorothy.
3. **Ronda 4: Magic Carpet.** Elige la dirección que empuje a tus Card Soldier hacia un espacio libre y lleve a Pegasus a un combate que ahora ganará.
4. **De la ronda 5 en adelante: Dorothy, y luego cerrar.** Desde el parche del 21 de septiembre cuesta 4, pero la ronda 4 es de Magic Carpet, y una ronda después ella llega con el contador más alto. Hare tiene Primer golpe y Mover: golpea antes de la respuesta y mantiene el contador en marcha. [Basilisk](/es/cards/basilisk) con Toque mortal es la respuesta barata a un cuerpo demasiado grande para combatirlo de igual a igual, y En Passant convierte un Pegasus duplicado en una eliminación.

## Lo que el mazo no puede hacer

El autor enumera dos puntos débiles, y son honestos: **puedes acabar muy atascado con tus cartas** y **algunos combos no son consistentes**. Los dos tienen el mismo origen: [Flying Monkey](/es/cards/flying-monkey) mueve a un personaje a un espacio *al azar*, la copia de Card Soldier va al espacio que dejó y Magic Carpet lo mueve todo, incluidos los aliados que querías donde estaban. Planifica la dirección antes de jugar Magic Carpet y no cuentes con que un espacio concreto esté libre.

## Matchups

Los datos de la clasificatoria no son públicos: esta es una lectura de las listas, no un win rate.

- **Contra mazos agresivos.** La Witch y Roo aguantan los carriles en las primeras rondas; el Toque mortal de Basilisk responde al primer cuerpo grande. Dorothy puede esperar: es mejor tarde, cuando el contador está alto.
- **Contra mazos de control.** Este es el buen matchup. Las copias de Card Soldier y los Flying Monkey siguen volviendo, así que una sola limpieza no vacía tu tablero. Después de una limpieza, ten un Twister Toss en la mano para reactivar el contador.
- **Contra otros mazos move.** Quien más se mueve consigue la Dorothy más grande, pero Flying Monkey mueve a *cualquier* personaje: úsalo para sacar a un Pegasus enemigo del espacio donde iba a duplicarse.

## Adónde ir ahora

- La [página del mazo](/es/decks/community/dorothy-combo-7503) tiene la lista completa, los gráficos, las notas del autor, “Abrir en el deck builder” y el código del juego.
- Los buffs de los que nace esta lista están en las [notas del parche del 21 de septiembre](/es/news/demo-patch-notes-0921); MetaShifting sigue cada cambio en [su propia página](/es/metashifting).
- Las estadísticas de las cartas son las del [parche 0.7 del 29 de septiembre de 2026](/es/news/patch-0-7), que subió el coste de Spellbook de tres a cuatro de maná y cambió el efecto de Twister Toss. La tabla describe Twister Toss según las notas del parche: todavía no hemos leído su nuevo texto en el juego. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "trick-or-treat-legion-guide": {
    title: "The Trick-or-Treat Legion: cómo jugar el mazo de Legion of the Dead",
    metaTitle: "Guía del mazo de Legion of the Dead",
    excerpt: "La lista de Legion of the Dead hecha para ser impredecible: cómo funciona el tablero de Zombies, el combo Golden Egg y Boogeyman, el mulligan y los matchups.",
    faq: [
      {
        q: "¿Qué hace Legion of the Dead?",
        a: "Es una Legendaria de tipo hechizo que cuesta 7 de maná: llena tu tablero de Zombies (2⚔️/2❤️). Una carta, todos los espacios libres ocupados.",
      },
      {
        q: "¿En qué consiste el combo de Golden Egg y Boogeyman?",
        a: "Boogeyman es un 7/7 de 4 de maná cuya habilidad Al revelar destruye al aliado de su ubicación con menos Poder, incluso a sí mismo. Golden Egg es un 0/1 que, al morir, invoca una Golden Goose 5/5 en su espacio: juega primero el Huevo y la habilidad de Boogeyman lo convertirá en una Goose en lugar de matar a uno de tus cuerpos.",
      },
      {
        q: "¿Qué conservas en el mulligan?",
        a: "Bagheera y Thumbelina, idealmente junto a Bullseye. También vale la pena conservar en la mano inicial la pareja Golden Egg más Boogeyman.",
      },
      {
        q: "¿Por qué es importante Mind Palace?",
        a: "El mazo vacía la mano rápido: sin las dos cartas que roba Mind Palace, te quedas sin jugadas antes de que llegue la Legendaria.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**The Trick-or-Treat Legion** es una lista **evil** liderada por [Legion of the Dead](/es/cards/legion-of-the-dead), publicada en OriginsMeta el 22 de septiembre de 2026 por [Davdas](/es/authors/davdas), miembro del staff del sitio, y etiquetada para la **ladder**, el juego **competitivo** y los **torneos**. Circulan varias versiones del mazo Legion; esta, en palabras del autor, busca aumentar su imprevisibilidad reuniendo cartas que le "hacen una travesura" al tablero rival en cada ronda. La lista completa y los gráficos están en la [ficha del mazo](/es/decks/community/the-trick-or-treat-legion-72c4).

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias de cada una.

| Carta | Coste | Qué hace |
| --- | --- | --- |
| [Legion of the Dead](/es/cards/legion-of-the-dead) ★ | 7 | Legendaria de tipo hechizo: llena tu tablero de Zombies (2⚔️/2❤️) |
| [Bullseye](/es/cards/bullseye) | 1 | Hechizo: 3 de daño a CUALQUIER personaje |
| [Thumbelina](/es/cards/thumbelina) | 1 | 2/2, sin habilidad |
| [Bagheera](/es/cards/bagheera) | 2 | 1/1; Al revelar en un espacio central obtiene +2⚔️/+2❤️ |
| [Morgiana](/es/cards/morgiana) | 2 | 2/3; impide que se activen TODAS las habilidades Al revelar en su ubicación |
| [Mind Palace](/es/cards/mind-palace) | 3 | Hechizo: roba 2 cartas |
| [Asanbosam](/es/cards/asanbosam) | 3 | 5/4; Al revelar descarta una carta aleatoria de coste par |
| [Golden Egg](/es/cards/golden-egg) | 3 | 0/1; Al morir invoca una Golden Goose (5/5) en su espacio |
| [Flying Monkey](/es/cards/flying-monkey) | 3 | 4/1; Al revelar mueve a CUALQUIER otro personaje a un espacio aleatorio de su ubicación |
| [En Passant](/es/cards/en-passant) | 3 | Hechizo: mueve a un aliado e inflige su Poder al personaje de enfrente |
| [Boogeyman](/es/cards/boogeyman) | 4 | 7/7; Al revelar destruye al aliado de su ubicación con menos Poder, incluso a sí mismo |
| [White Queen](/es/cards/white-queen) | 4 | 3/3; Al revelar devuelve a CUALQUIER personaje a la mano de su dueño |
| [Impundulu](/es/cards/impundulu) | 5 | 3/6; cuando ataca añade un Lightning Strike a tu mano, que se descarta antes del combate de la ronda siguiente |

Diez unidades y tres hechizos. Las tres cartas baratas no son relleno: este mazo necesita que el tablero sea suyo antes de que llegue la Legendaria, porque los Zombies solo ocupan espacios *libres*.

## Cómo gana el mazo

Tres cartas hacen el daño —**Boogeyman, Asanbosam e Impundulu**— y todo lo demás existe para protegerlas o abrirles el camino.

- **Boogeyman** es un 7/7 por cuatro de maná, la mejor relación entre coste y estadísticas de la lista, con un inconveniente: al revelarse destruye al aliado de su ubicación con menos Poder, él incluido. Ponlo en un carril vacío y se mata a sí mismo; ponlo junto a un [Golden Egg](/es/cards/golden-egg) y el que muere es el Huevo, que deja una Golden Goose 5/5 en su espacio. Ese es el combo que señala el autor: dos cartas, un 7/7 y un 5/5.
- **Asanbosam** es un 5/4 por tres de maná y, al revelarse, hace que el rival descarte una carta aleatoria de coste par.
- **Impundulu** convierte cada ataque en un [Lightning Strike](/es/cards/lightning-strike) en tu mano: daño repetible, siempre que lo gastes antes del siguiente combate.

La **Legendaria** cierra la partida en lugar de empezarla: a siete de maná, *Llena tu tablero de Zombies* ocupa de golpe todos los espacios libres. Rinde al máximo en la ronda siguiente a un intercambio que te ha vaciado el lado del tablero, o en las dos ubicaciones que no estabas disputando.

## Las "travesuras"

[En Passant](/es/cards/en-passant), [Flying Monkey](/es/cards/flying-monkey) y [White Queen](/es/cards/white-queen) son lo que el autor quiere decir con hacer una travesura en cada ronda.

- **En Passant** mueve a un aliado e inflige su Poder al personaje de enfrente: con Boogeyman o una Golden Goose son entre cinco y siete de daño, con cambio de posición incluido.
- **Flying Monkey** mueve a CUALQUIER otro personaje a un espacio aleatorio de su ubicación: saca del carril a un bloqueador enemigo, o lleva a uno de tus cuerpos adonde está la pelea. El espacio es aleatorio, así que es una travesura, no un plan.
- **White Queen** devuelve a CUALQUIER personaje a la mano de su dueño: un finalizador enemigo desaparece durante una ronda, o tu propio Golden Egg vuelve para jugarse de nuevo junto a un segundo Boogeyman.

[Morgiana](/es/cards/morgiana) es la carta discreta: en su ubicación no se activa ninguna habilidad Al revelar, de ninguno de los dos bandos. Juégala donde las habilidades Al revelar del rival hagan más daño, pero recuerda que también frena las tuyas, incluida la de Boogeyman.

## Mulligan

La nota del autor es breve y clara: **Bagheera y Thumbelina son inicios perfectos junto a Bullseye**, y **Golden Egg más Boogeyman pueden decidir la partida incluso desde la mano inicial**. Bagheera en un espacio central es un 3/3 por un maná; Thumbelina es un simple 2/2 que, por un maná, da presencia en el tablero sin tener que pensarlo.

## Ronda a ronda

1. **Rondas 1–2: ocupa espacio a bajo coste.** Bagheera en el centro, Thumbelina donde esperes pelear, Bullseye sobre cualquier cosa con tres de Salud.
2. **Ronda 3: la primera amenaza.** Asanbosam como 5/4, o el Golden Egg en el carril al que irá Boogeyman en la ronda siguiente.
3. **Ronda 4: Boogeyman.** Junto al Huevo si lo tienes; si no, junto al cuerpo más pequeño que puedas permitirte perder, y nunca en un carril vacío.
4. **Rondas 5–6: presión y cartas.** Impundulu empieza a producir Strikes; Mind Palace rellena la mano. El autor lo dice sin rodeos: sin Mind Palace, el mazo se queda sin cartas demasiado pronto.
5. **Ronda 7: Legion of the Dead.** Cada espacio libre se convierte en un 2/2. Cuenta los espacios antes de jugarla: después de una ronda con muchos intercambios, vale dos o tres cuerpos más.

## Matchups

Los datos de la clasificatoria no son públicos, así que esta es la lectura de OriginsMeta sobre las listas.

- **Contra los mazos que llenan el tablero.** Los Zombies llegan a los espacios libres, así que cuanto más lleno tenga el tablero el rival, menos hace por ti la Legendaria. Usa primero Bullseye y Boogeyman para abrir el tablero, y guarda Flying Monkey para el cuerpo potenciado.
- **Contra los mazos de control.** El descarte de Asanbosam y los Strikes de Impundulu son la presión que no depende de que el tablero sobreviva. Guárdate un Boogeyman para después de una limpieza: un 7/7 por cuatro de maná es la forma más rápida de reconstruir.
- **Contra los mazos de habilidades Al revelar** (por ejemplo [On Reveal Mid Range](/es/decks/community/on-reveal-mid-range-772e), que repite cada habilidad Al revelar con Mulan). Aquí es donde Morgiana se gana su sitio: ponla en la ubicación donde el rival acumula habilidades, acepta que allí también se detienen tus habilidades Al revelar y pelea los otros dos carriles con normalidad.

## Los puntos débiles, en palabras del autor

Son dos, según la ficha del mazo: **Mind Palace es muy importante para no quedarte sin cartas demasiado pronto** y **Boogeyman necesita un objetivo válido, o Morgiana**. Vale la pena repetir el segundo: el cuerpo de 7/7 solo es bueno si en esa ubicación hay otra cosa con menos Poder. El Golden Egg es el seguro más barato; los Zombies de la Legendaria, el de la fase final.

## Adónde ir ahora

- La [ficha del mazo](/es/decks/community/the-trick-or-treat-legion-72c4) tiene la lista con los gráficos, las notas del autor, “Abrir en el deck builder” y el código del juego (OTCG2…).
- Las estadísticas de las cartas son las del [parche 0.7 del 29 de septiembre de 2026](/es/news/patch-0-7), que subió el coste de Bagheera de uno a dos de maná y el de Mind Palace de dos a tres. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "three-pigs-midrange-guide": {
    title: "3 Pigs Mid Range: cómo jugar el mazo midrange de Three Not So Little Pigs",
    metaTitle: "Guía del mazo de Three Not So Little Pigs",
    excerpt: "Plan de juego, mulligan y ronda a ronda de 3 Pigs Mid Range, el mazo midrange liderado por Three Not So Little Pigs, para ladder y competitivo.",
    faq: [
      {
        q: "¿Qué Legendaria lidera 3 Pigs Mid Range?",
        a: "Three Not So Little Pigs, un 3/3 de 7 de maná con Arrollar: su habilidad Al revelar invoca un Not So Little Pig con Arrollar en cada una de las otras ubicaciones, así que una sola carta pone un cuerpo en cada carril.",
      },
      {
        q: "¿Qué conservas en el mulligan?",
        a: "Busca siempre Bagheera, Ali Baba, Big Bad Wolf y Rumple. Contra mazos con cartas peligrosas de 4 de Salud, como Van Helsing o Glinda, conserva también Axe Throw.",
      },
      {
        q: "¿Cómo cierra el mazo una partida?",
        a: "Con En Passant, que mueve a un aliado y golpea al personaje de enfrente; con Ellen Trechend, cuyo Arrollar hace pasar el daño hasta la barrera; y con los Lightning Strikes que Impundulu añade a tu mano cada vez que ataca.",
      },
      {
        q: "¿Cómo pruebo el mazo?",
        a: "Abre la ficha del mazo en OriginsMeta y pulsa “Abrir en el deck builder”, o “Copiar código del juego” para pegar el código del juego (OTCG2…) en Origins. El deck builder comprueba la regla de 1 Legendaria + 12 cartas × 2.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**3 Pigs Mid Range** es el segundo mazo publicado en OriginsMeta por [Davdas](/es/authors/davdas), miembro del staff del sitio, el 15 de septiembre de 2026. Es una lista **midrange** liderada por [Three Not So Little Pigs](/es/cards/three-not-so-little-pigs), etiquetada para la **ladder** y el juego **competitivo**. La idea es sencilla: dominar el tablero en las primeras rondas, tomar ventaja en al menos una ubicación y luego cerrar con cartas que castigan al rival que se cree a salvo detrás de una barrera. La lista completa, los gráficos de composición y el código del juego están en la [ficha del mazo](/es/decks/community/3-pigs-mid-range-6311); esta guía explica cómo pilotarlo. Una segunda guía trata los [matchups, las interacciones clave y Conquest](/es/guides/three-pigs-midrange-matchups).

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias de cada una.

| Carta | Coste | Función |
| --- | --- | --- |
| [Three Not So Little Pigs](/es/cards/three-not-so-little-pigs) ★ | 7 | Legendaria: Arrollar y, con su habilidad Al revelar, invoca un Not So Little Pig con Arrollar en cada una de las otras ubicaciones |
| [Bagheera](/es/cards/bagheera) | 2 | Carta de dos de maná que crece si se juega en un espacio central |
| [Rumple](/es/cards/rumple) | 2 | 2/2 que te da +1 de maná en la ronda siguiente |
| [Axe Throw](/es/cards/axe-throw) | 2 | 4 de daño a cualquier personaje |
| [Piglet](/es/cards/piglet) | 2 | Al revelar: potencia a los demás aliados de su ubicación |
| [Mind Palace](/es/cards/mind-palace) | 3 | Roba 2 cartas |
| [Big Bad Wolf](/es/cards/big-bad-wolf) | 3 | 3/3 que obtiene +1/+1 después de cada combate |
| [Wicked Witch of the West](/es/cards/wicked-witch-of-the-west) | 3 | 1/5: cuando sobrevive al daño, añade un Flying Monkey a tu mano y se mueve un espacio a la izquierda |
| [En Passant](/es/cards/en-passant) | 3 | Mueve a un aliado e inflige daño igual a su Poder al personaje de enfrente |
| [Ali Baba](/es/cards/ali-baba) | 3 | 2/2 que roba una carta cuando daña la barrera rival |
| [Frog Prince](/es/cards/frog-prince) | 3 | Elige +3 de Poder o +3 de Salud al revelarse |
| [Impundulu](/es/cards/impundulu) | 5 | 3/6: cada vez que ataca, añade un Lightning Strike a tu mano |
| [Ellen Trechend](/es/cards/ellen-trechend) | 8 | Arrollar; con su habilidad Al revelar crece por cada carta enemiga de su ubicación |

Nueve unidades y tres hechizos. Todo salvo Impundulu, los Pigs y Ellen Trechend cuesta tres de maná o menos, y por eso el autor dice que la curva es "muy sólida": siempre hay algo que jugar de la ronda uno a la cuatro.

## Cómo gana el mazo

El plan, según la ficha del mazo: tomar el control del tablero en las primeras rondas, ponerse por delante en al menos una ubicación y después cerrar con tres cartas.

- **En Passant** mueve a un aliado e inflige daño igual a su Poder al personaje de enfrente: despeja el camino a uno de tus cuerpos grandes o convierte un Big Bad Wolf crecido en eliminación.
- **Ellen Trechend** tiene Arrollar y, al revelarse, crece por cada carta enemiga de su ubicación: cuanto más haya invertido el rival en un carril, más fuerte golpea, y el Arrollar hace pasar el daño sobrante a través del bloqueador hasta la barrera. La ficha del mazo la llama "un finalizador al borde de lo ilegal".
- **Impundulu**, si has jugado bien las primeras rondas, te recompensa con un Lightning Strike cada vez que ataca. Cada Strike debe usarse antes del siguiente combate o se descarta, así que reserva dos de maná cada ronda para usarlo.

La Legendaria es el puente entre las dos fases. Por siete de maná, Three Not So Little Pigs pone un cerdito con Arrollar en cada una de las otras dos ubicaciones con una sola carta, además de su propio cuerpo de 3/3 con Arrollar. Jugada en curva, rellena todo el tablero la ronda antes de que Ellen Trechend entre en juego.

## Mulligan

Busca siempre **Bagheera, Ali Baba, Big Bad Wolf y Rumple**: dan un buen inicio en curva y apoyan a los cerditos que ya están en juego. Contra mazos con cartas peligrosas de 4 de Salud, como Van Helsing o Glinda, conserva también **Axe Throw**: inflige exactamente cuatro de daño a cualquier personaje. Ellen Trechend e Impundulu no son lo que quieres en la mano inicial: el mazo las encuentra más tarde con Mind Palace y Ali Baba.

## Ronda a ronda

1. **Rondas 1–3: toma el tablero.** Bagheera en un espacio central, luego Rumple o Piglet, luego una carta de tres. Rumple en la ronda dos significa cuatro de maná en la ronda tres, o sea, un Wolf más Bagheera o una Witch más un hechizo. La Wicked Witch of the West es el muro del mazo: con cinco de Salud sobrevive a la mayoría de los golpes tempranos, y cada vez que lo hace recibes un Flying Monkey en la mano y ella se mueve un espacio a la izquierda.
2. **Rondas 4–6: elige un carril y presiona.** Ali Baba quiere golpear una barrera: cada vez que lo hace, robas. Frog Prince es o un 5/2 que intercambia a su favor o un 2/5 que aguanta un carril; elige después de ver lo que ha revelado el rival. Impundulu baja en la ronda cinco y empieza a producir Lightning Strikes desde su primer ataque.
3. **Rondas 7–8: los finalizadores.** Los Pigs en la siete (o en la seis con un Rumple la ronda anterior), Ellen Trechend en la ocho, en la ubicación donde el rival tenga más cartas. Usa En Passant en la misma ronda para llevar una amenaza adonde no se la espera, o para quitar de en medio al único bloqueador que estorba.

## Mantenerse en curva

La ficha del mazo es clara sobre el principal punto débil: "salirse de la curva reduce mucho su potencial". La lista no tiene limpieza de tablero ni nada que cure tus barreras, así que cada ronda que te saltas es una ronda que el rival obtiene gratis. Dos hábitos ayudan. No te guardes Rumple para un turno "perfecto": el maná extra vale más al principio. Y no retengas los Lightning Strikes en la mano esperando un objetivo mejor: un Strike usado contra una barrera sigue siendo tres de daño que, si no, perderías.

## Adónde ir ahora

- La [ficha del mazo](/es/decks/community/3-pigs-mid-range-6311) tiene la lista con los gráficos de curva de maná, sagas y palabras clave, las notas del autor, el botón “Abrir en el deck builder” para el [deck builder](/es/deck-builder) y el código del juego (OTCG2…) para pegar en Origins.
- [Matchups, interacciones clave y Conquest](/es/guides/three-pigs-midrange-matchups) es la segunda parte de esta guía.
- Las estadísticas de las cartas son las del parche del 21 de septiembre de 2026, comprobadas en el juego el 22 de septiembre, con los cambios del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: Bagheera ahora cuesta dos de maná y Mind Palace, tres. Varias cartas de esta lista se retocaron en los parches 0.6.2 y 0.6.3, y el 21 de septiembre Frog Prince dejó de borrar las mejoras que ya tenía: consulta el historial de cambios de equilibrio en la ficha de cada carta. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "three-pigs-midrange-matchups": {
    title: "3 Pigs Mid Range: matchups, interacciones clave y Conquest",
    metaTitle: "Matchups del mazo de Three Not So Little Pigs",
    excerpt: "Segunda parte de la guía de 3 Pigs Mid Range: las interacciones que ganan partidas, cómo jugar los principales matchups, los errores que evitar y Conquest.",
    faq: [
      {
        q: "¿Qué hace Ellen Trechend contra un tablero lleno?",
        a: "Al revelarse crece por cada carta enemiga de su ubicación y tiene Arrollar, así que un carril que el rival ha llenado se convierte en su mejor objetivo: el daño que supera la Salud del bloqueador va a la barrera.",
      },
      {
        q: "¿Cómo se juega contra los mazos de Van Helsing?",
        a: "Guarda Axe Throw para Van Helsing, que tiene cuatro de Salud, presiona pronto, antes de que Forbidden Knowledge se pueda lanzar con ocho de maná, y apunta los Lightning Strikes a los personajes en lugar de a las barreras mientras Boitata esté en el tablero.",
      },
      {
        q: "¿Se pueden jugar juntos 3 Pigs Mid Range y Healing Healsing en Conquest?",
        a: "Sí. Los dos mazos tienen Legendarias distintas y comparten una sola carta, Ali Baba, así que se diferencian en doce cartas únicas, Legendaria incluida: más de las 8 que la Crimson Cup exige entre cada par de mazos.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## Antes de empezar

Esta es la segunda parte de la guía de **3 Pigs Mid Range**, el mazo midrange liderado por [Three Not So Little Pigs](/es/cards/three-not-so-little-pigs) que [Davdas](/es/authors/davdas), del staff de OriginsMeta, publicó el 15 de septiembre de 2026. La [primera parte](/es/guides/three-pigs-midrange-guide) trata la lista, el plan de juego, el mulligan y el juego ronda a ronda. Aquí vemos las interacciones que deciden las partidas, los matchups y el formato para el que está etiquetado el mazo. Las notas del autor están en la [ficha del mazo](/es/decks/community/3-pigs-mid-range-6311); la lectura de los matchups que sigue es de OriginsMeta y se basa en los textos de las cartas del parche 0.6.3; los cambios del parche del 21 de septiembre y del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre, que subió el coste de Bagheera a dos de maná y el de Mind Palace a tres, están en el [MetaShifting](/es/metashifting).

## Cinco interacciones que conviene conocer

1. **Rumple hacia los finalizadores.** Rumple te da +1 de maná en la ronda siguiente. Jugado en la ronda cinco, te permite revelar Three Not So Little Pigs en la ronda seis, una ronda entera antes de que el rival espere una carta de siete; jugado en la ronda seis, pone a Ellen Trechend en el tablero en la ronda siete.
2. **La Wicked Witch y su Flying Monkey.** La Witch es un 1/5: rara vez muere de un solo golpe, y cada vez que sobrevive al daño recibes un [Flying Monkey](/es/cards/flying-monkey) en la mano y ella se mueve un espacio a la izquierda. La habilidad Al revelar del Monkey mueve a cualquier otro personaje, tuyo o del rival, a un espacio aleatorio de su ubicación: úsala para sacar a un bloqueador enemigo del carril por el que entras con Arrollar, o para llevar un Wolf adonde está la pelea.
3. **En Passant sobre un cuerpo crecido.** El hechizo mueve a un aliado e inflige daño igual a su Poder al personaje de enfrente. Con un Big Bad Wolf que ha combatido dos veces son cinco de daño más un cambio de posición; con Ellen Trechend es una eliminación que además lleva su Arrollar adonde la barrera está más débil. También es la respuesta a un bloqueador plantado delante de uno de tus cerditos.
4. **Los Lightning Strikes de Impundulu.** Cada ataque añade un [Lightning Strike](/es/cards/lightning-strike), dos de maná por tres de daño a cualquier personaje o barrera, que debe usarse antes del siguiente combate. Son tres de daño repetibles y dirigidos: suficientes para la mayoría de las cartas de las primeras rondas del pool actual, o un golpe directo a una barrera cuando el tablero ya es tuyo.
5. **Piglet sobre los cerditos.** La habilidad Al revelar de Piglet potencia a los demás aliados de su ubicación. La ronda después de los Pigs, un Piglet junto a un Not So Little Pig crea un cuerpo con Arrollar que golpea más fuerte: la ficha del mazo señala que las cartas del mulligan "apoyan a los cerditos que ya están en el tablero".

## Matchups

Los datos de la clasificatoria todavía no son públicos, así que lo que sigue es una lectura de las listas, no un win rate.

**Contra el control de Van Helsing, por ejemplo [Healing Healsing](/es/decks/community/healing-healsing-9411), del mismo autor.** Es el matchup en el que piensa la nota del mulligan cuando dice que conserves Axe Throw: Van Helsing es un 3/4, y cuatro de daño lo quitan de en medio antes de que sus Tools empiecen a llegar en cada combate. Haz daño pronto, porque el mazo de control quiere llegar a ocho de maná para Forbidden Knowledge, que destruye a todos los personajes del tablero, tuyos y suyos. No juegues los Pigs y Ellen Trechend en la misma ventana: guarda un finalizador para la ronda posterior a la limpieza. Mientras Boitata esté en juego, el daño de hechizos a sus barreras se inflige en cambio a las tuyas, así que apunta los Lightning Strikes a los personajes hasta que desaparezca.

**Contra los tableros llenos de unidades (listas estilo Swarm, Mulan).** Cuantas más unidades ponen, más grande se hace Ellen Trechend: crece por cada carta enemiga de su ubicación. Mantén la Witch como muro en el carril que están inundando, juega Frog Prince como 2/5 en lugar de como 5/2, y guarda Axe Throw para la carta que potencia a las demás. [Mulan](/es/cards/mulan) repite las habilidades Al revelar de sus aliados, así que es el objetivo prioritario.

**Contra otros mazos midrange (King Arthur, Robin Hood).** Decide el tempo: quien se sale de la curva pierde. Aquí Rumple rinde al máximo, y los Strikes de Impundulu marcan la diferencia con el tablero igualado. La habilidad Al revelar de [Robin Hood](/es/cards/robin-hood) inflige 2 de daño a todos los enemigos, lo que mata a Bagheera, a Piglet y a un Rumple recién jugado, pero no a la Witch ni a un Frog Prince jugado como 2/5: a ocho de maná, no sobrecargues un carril con unidades pequeñas. [King Arthur](/es/cards/king-arthur) da Escudo a los personajes Good, así que guarda Axe Throw para cuando el Escudo ya se haya gastado.

## Errores que evitar

- **Jugar los Pigs como rescate.** La Legendaria invoca cerditos en espacios aleatorios de las otras ubicaciones: rinde al máximo cuando esos carriles ya tienen un Wolf o una Witch junto a los que pelear, no cuando todo está ya perdido.
- **Guardarse Rumple.** Es un cuerpo de 2/2 con un bonus, y el bonus vale más entre las rondas dos y seis.
- **Desperdiciar Lightning Strikes.** Se descartan antes del siguiente combate: un Strike a una barrera es mejor que un Strike perdido.
- **Olvidar los puntos débiles.** La ficha del mazo los enumera: sin eliminación masiva y sin curación para tus barreras. No entres en una carrera de daño contra un mazo que cura salvo que ya vayas por delante en el tablero.

## Conquest y la etiqueta "competitivo"

El mazo está etiquetado tanto para la ladder como para el juego competitivo. El Conquest, que se estrenó en el Big Bob's Playtest Battle, es también el formato de la [Crimson Cup](/es/news/crimson-cup-format-check-in) del Steam Next Fest: se registran tres mazos con Legendarias distintas, con al menos 8 cartas únicas entre cada par de mazos (reglas anunciadas el 24 de septiembre de 2026). 3 Pigs Mid Range hace pareja de forma natural con la otra lista del mismo autor, [Healing Healsing](/es/decks/community/healing-healsing-9411): Legendarias distintas, y la única carta que comparten es Ali Baba, así que se diferencian en doce cartas únicas, Legendaria incluida. El [deck builder](/es/deck-builder) cuenta la diferencia por ti en el modo torneo.
`,
  },
  "healing-healsing-guide": {
    title: "Healing Healsing: cómo jugar el mazo de control de Van Helsing",
    metaTitle: "Guía del mazo de Van Helsing: Healing Healsing",
    excerpt: "Plan de juego, mulligan y ronda a ronda de Healing Healsing, el mazo de control de Van Helsing que cura, roba cartas y reinicia el tablero.",
    faq: [
      {
        q: "¿Qué Legendaria lidera Healing Healsing?",
        a: "Van Helsing, un 3/4 de 4 de maná: antes de cada combate añade Van Helsing's Tools a tu mano si no la tienes, una carta de Elige uno que juega Holy Water, Silver Bullet, Garlic o Wooden Stake.",
      },
      {
        q: "¿Qué conservas en el mulligan?",
        a: "Conserva Ali Baba, Baby Bear, Scarecrow, Van Helsing y Spellbook; contra aggro, conserva también Jill. Shahrazad y Phuong Hoang no son lo que quieres en las primeras rondas.",
      },
      {
        q: "¿Cuándo se lanza Forbidden Knowledge?",
        a: "Con ocho de maná, es decir, a partir de la ronda ocho o nueve, idealmente en una ronda en la que el rival revele primero: él juega sus cartas y luego el hechizo destruye a todos los personajes del tablero.",
      },
      {
        q: "¿Cómo gana el mazo si también destruye su propio tablero?",
        a: "Por ventaja de cartas: Spellbook, Scarecrow y Ali Baba mantienen la mano llena, Baby Bear deja tras de sí a Papa Bear al morir, Jekyll se transforma en Hyde en la mano y las curaciones hacen crecer a Phuong Hoang hasta que el rival se queda sin respuestas.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## El mazo en un párrafo

**Healing Healsing** fue el primer mazo publicado en OriginsMeta, el 15 de septiembre de 2026, por [Davdas](/es/authors/davdas), miembro del staff del sitio. Es una lista de **control** liderada por [Van Helsing](/es/cards/van-helsing), etiquetada para la **ladder**. El plan es sobrevivir a las primeras rondas sacando valor, curar el daño mientras [Phuong Hoang](/es/cards/phuong-hoang) crece con cada curación y reiniciar el tablero con [Forbidden Knowledge](/es/cards/forbidden-knowledge) cuando tengas ocho de maná. La lista completa, los gráficos de composición y el código del juego están en la [ficha del mazo](/es/decks/community/healing-healsing-9411); esta guía explica cómo pilotarlo. Una segunda guía trata los [matchups, las interacciones clave y los errores que evitar](/es/guides/healing-healsing-matchups).

## La lista

Veinticinco cartas: la Legendaria más doce cartas con dos copias de cada una.

| Carta | Coste | Función |
| --- | --- | --- |
| [Van Helsing](/es/cards/van-helsing) ★ | 4 | Legendaria: antes del combate añade Van Helsing's Tools a tu mano si no la tienes |
| [Baby Bear](/es/cards/baby-bear) | 3 | Golpea a los enemigos que dañan tu barrera; Al morir añade Papa Bear a tu mano |
| [Scarecrow](/es/cards/scarecrow) | 2 | Al revelar: roba una carta |
| [Shahrazad](/es/cards/shahrazad) | 2 | 1/5: cura 1 de daño de tu barrera cada vez que una carta entra en tu mano |
| [Ali Baba](/es/cards/ali-baba) | 3 | 2/2 que roba una carta cuando daña la barrera rival |
| [Jill](/es/cards/jill) | 3 | 2/4: cura 2 de daño de tu barrera cada vez que recibe daño |
| [Spellbook](/es/cards/spellbook) | 4 | Durante el resto de la partida, un hechizo aleatorio en la mano al inicio de cada ronda |
| [Phuong Hoang](/es/cards/phuong-hoang) | 3 | Renacer, Mover; obtiene +1/+1 cada vez que se cura a un aliado o una barrera |
| [Jekyll](/es/cards/jekyll) | 4 | Al revelar cura 3; si sigue en la mano después del combate, se convierte en Hyde, un 5/3 con Arrollar |
| [Searing Light](/es/cards/searing-light) | 3 | 4 de daño a un enemigo y 4 de curación a tu barrera de esa ubicación |
| [Boitata](/es/cards/boitata) | 5 | 5/5: el daño de hechizos y habilidades a tus barreras se inflige en cambio a la barrera rival |
| [Tin Woodman](/es/cards/tin-woodman) | 6 | Al revelar cura 8 a cualquier otro personaje o barrera de su ubicación |
| [Forbidden Knowledge](/es/cards/forbidden-knowledge) | 8 | Destruye a todos los personajes |

Nueve unidades y tres hechizos; casi todo cuesta entre dos y cuatro, con Boitata, Tin Woodman y Forbidden Knowledge en la parte alta. Tres cartas roban, cinco curan y una limpia el tablero.

## Cómo gana el mazo

El plan de la ficha del mazo, en cuatro pasos:

1. **Controlar las primeras rondas** sacando valor rápido con Spellbook y Ali Baba.
2. **Llegar a la ronda ocho o nueve** y lanzar Forbidden Knowledge para tomar la iniciativa. Intenta lanzarlo en una ronda en la que el rival sea el primero en revelar, para que sus cartas estén en el tablero cuando se resuelva el hechizo.
3. **Ganar por ventaja de cartas y valor.** El mazo rival debería quedarse sin recursos mientras tú aún tienes curación suficiente para hacer crecer el daño de Phuong Hoang.
4. **Mantener el control.** Las cartas extra te permiten controlar el tablero durante mucho tiempo.

Dos motores hacen que todo funcione. El primero son las **cartas que entran en tu mano**: Van Helsing añade sus Tools antes de cada combate, Spellbook añade un hechizo al inicio de cada ronda, Scarecrow y Ali Baba roban, y cada una de esas cartas cura 1 gracias a Shahrazad. El segundo es la **curación**: cada curación, desde el único punto de Shahrazad hasta los ocho de Tin Woodman, da +1/+1 a Phuong Hoang. Una Phuong que lleva unas cuantas rondas en el tablero es la verdadera amenaza del mazo, y además tiene las palabras clave Renacer y Mover (consulta su ficha).

## Van Helsing's Tools

La Legendaria en sí es un 3/4 por cuatro de maná. Lo que importa es la carta que añade antes de cada combate cuando no la tienes ya: [Van Helsing's Tools](/es/cards/van-helsings-tools), gratis desde el parche 0.6.2, te deja elegir uno de cuatro efectos.

- [Holy Water](/es/cards/holy-water): quita todas las habilidades a cualquier personaje.
- [Silver Bullet](/es/cards/silver-bullet): daño a cualquier personaje.
- [Garlic](/es/cards/garlic): Aturde a cualquier personaje.
- [Wooden Stake](/es/cards/wooden-stake): destruye a cualquier personaje dañado.

"Si no la tienes" es la cláusula que hay que recordar: usa las Tools cada ronda o Van Helsing deja de añadirlas. Wooden Stake es la eliminación de objetivo único que, según la ficha del mazo, la lista no tiene en ninguna otra carta: daña a un personaje con el golpe de Baby Bear, con Searing Light o con la Silver Bullet, y luego clávale la estaca.

## Mulligan

Conserva **Ali Baba, Baby Bear, Scarecrow, Van Helsing y Spellbook**. Contra mazos agresivos, conserva también **Jill**: cura 2 de tu barrera cada vez que recibe daño. Shahrazad y Phuong Hoang no sirven en las primeras rondas: son la recompensa, no la preparación, así que devuélvelas al mazo.

## Ronda a ronda

1. **Rondas 1–3: preparación.** Scarecrow o Baby Bear en la dos, Spellbook o Ali Baba en la tres. Spellbook es la mejor jugada de la ronda tres: a partir de ahí empiezas cada ronda con un hechizo extra, y Shahrazad convierte cada uno de ellos en una curación.
2. **Rondas 4–5: Van Helsing y las primeras curaciones.** Van Helsing en la cuatro, o Jekyll para curar una unidad o una barrera dañada. Phuong Hoang baja cuando hay al menos una fuente de curación en el tablero. Boitata en la cinco: a partir de ahí, el daño de hechizos y habilidades a cualquiera de tus barreras se inflige en cambio a la barrera rival de esa ubicación.
3. **Rondas 6–7: estabilizar.** Los ocho puntos de curación de Tin Woodman en la barrera bajo presión, Searing Light sobre la mayor amenaza, las Tools en cada combate.
4. **Ronda 8 o 9: Forbidden Knowledge.** Todo muere, en los dos lados. Tu lado pierde menos: Baby Bear te deja Papa Bear en la mano, un Jekyll guardado en la mano ya se ha convertido en Hyde, las Tools vuelven antes del siguiente combate y llevas toda la partida robando más cartas que el rival.

## Adónde ir ahora

- La [ficha del mazo](/es/decks/community/healing-healsing-9411) tiene la lista con los gráficos de curva de maná y palabras clave, las notas del autor, el botón “Abrir en el deck builder” para el [deck builder](/es/deck-builder) y el código del juego (OTCG2…) para pegar en Origins.
- [Matchups, interacciones clave y errores que evitar](/es/guides/healing-healsing-matchups) es la segunda parte de esta guía.
- Las estadísticas de las cartas son las del parche del 21 de septiembre de 2026, comprobadas en el juego el 22 de septiembre, con los cambios del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: Spellbook ahora cuesta cuatro de maná y los hechizos que añade ya no pueden ser Spellbook. Scarecrow, Van Helsing's Tools y otras cartas de esta lista cambiaron en los parches 0.6.2 y 0.6.3, y desde el 21 de septiembre Wooden Stake también puede elegir personajes con la Salud completa: consulta el historial de cambios de equilibrio en la ficha de cada carta. Los parches posteriores cambiaron otras cartas: la tabla de esta guía muestra los valores del [parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella) del 16 de diciembre de 2026.
`,
  },
  "healing-healsing-matchups": {
    title: "Healing Healsing: matchups, interacciones clave y errores que evitar",
    metaTitle: "Van Helsing: matchups de Healing Healsing",
    excerpt: "Guía de Healing Healsing, segunda parte: las interacciones de curación y robo, los principales matchups, los errores que hacen perder contra aggro y Conquest.",
    faq: [
      {
        q: "¿Cuál es la interacción más fuerte de Healing Healsing?",
        a: "Shahrazad con Van Helsing y Spellbook: las Tools antes de cada combate y el hechizo al inicio de cada ronda curan 1 cada uno gracias a Shahrazad, y cada curación da +1/+1 a Phuong Hoang.",
      },
      {
        q: "¿Cómo se juega contra 3 Pigs Mid Range?",
        a: "No llenes un carril: Ellen Trechend crece por cada carta enemiga de su ubicación. Guarda Boitata para los Lightning Strikes, cura el daño que hacen los cerditos con Arrollar y reserva Forbidden Knowledge para la ronda después de que bajen los Pigs.",
      },
      {
        q: "¿Qué hace perder partidas con este mazo?",
        a: "Lanzar Forbidden Knowledge demasiado pronto, dejar Van Helsing's Tools en la mano, con lo que él deja de añadirlas, y jugar Phuong Hoang antes de que haya algo que curar.",
      },
    ],
    body: `
**Escrita antes del parche 0.7.** Este mazo y esta guía se publicaron antes del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026: la lista y el plan de juego no son canónicos para la 0.7. Las tablas de cartas muestran los costes y las estadísticas de hoy.

## Antes de empezar

Esta es la segunda parte de la guía de **Healing Healsing**, el mazo de control de Van Helsing que [Davdas](/es/authors/davdas), del staff de OriginsMeta, publicó el 15 de septiembre de 2026 como primer mazo de la comunidad del sitio. La [primera parte](/es/guides/healing-healsing-guide) trata la lista, el plan de juego, el mulligan y el juego ronda a ronda. Aquí vemos las interacciones que deciden las partidas, los matchups y los errores que más caro se pagan. Las notas del autor están en la [ficha del mazo](/es/decks/community/healing-healsing-9411); la lectura de los matchups que sigue es de OriginsMeta y se basa en los textos de las cartas del parche 0.6.3; los cambios del parche del 21 de septiembre y del [parche 0.7](/es/news/patch-0-7) del 29 de septiembre, que subió el coste de Spellbook a cuatro de maná, están en el [MetaShifting](/es/metashifting).

## Cinco interacciones que conviene conocer

1. **Shahrazad y todo lo que te pone una carta en la mano.** [Shahrazad](/es/cards/shahrazad) cura 1 de daño de tu barrera en su ubicación cada vez que una carta entra en tu mano. Van Helsing añade sus Tools antes de cada combate, Spellbook añade un hechizo al inicio de cada ronda, Scarecrow y Ali Baba roban, la muerte de Baby Bear añade Papa Bear. Con Shahrazad y Van Helsing en el tablero curas en cada ronda sin gastar ni una carta.
2. **Cada curación alimenta a Phuong Hoang.** [Phuong Hoang](/es/cards/phuong-hoang) obtiene +1/+1 cada vez que se cura a un aliado o una barrera. La habilidad Al revelar de Tin Woodman es una sola curación de ocho puntos, así que es un solo +1/+1; las muchas curaciones pequeñas de Shahrazad valen más para Phuong que una grande.
3. **Jekyll y Hyde.** La habilidad Al revelar de [Jekyll](/es/cards/jekyll) cura 3 a cualquier otro personaje o barrera de su ubicación. Si sigue en la mano después del combate, se convierte en [Hyde](/es/cards/hyde), un 5/3 con Arrollar, y un Hyde que se queda en la mano vuelve a ser Jekyll: la misma carta es un sanador o un finalizador según cuándo la juegues.
4. **Boitata contra el burn.** Si un hechizo o una habilidad fuera a dañar una de tus barreras, [Boitata](/es/cards/boitata) inflige en su lugar ese daño a la barrera rival de esa ubicación. Contra mazos que cierran las partidas con Lightning Strike o Searing Light, Boitata convierte su alcance en el tuyo.
5. **La familia de Baby Bear.** [Baby Bear](/es/cards/baby-bear) golpea a cualquier enemigo que dañe tu barrera en su ubicación y, al morir, añade [Papa Bear](/es/cards/papa-bear) a tu mano; Papa Bear golpea más fuerte y añade [Mama Bear](/es/cards/mama-bear) al morir, y Mama Bear destruye a los enemigos que dañan tu barrera. Tres cuerpos por una sola carta de dos de maná, y lo mejor que puedes tener en el tablero cuando se resuelve Forbidden Knowledge.

## Matchups

Los datos de la clasificatoria todavía no son públicos, así que lo que sigue es una lectura de las listas, no un win rate.

**Contra 3 Pigs Mid Range (el [otro mazo](/es/decks/community/3-pigs-mid-range-6311) del mismo autor) y otras listas midrange.** Su finalizador, Ellen Trechend, crece por cada carta enemiga de su ubicación: reparte tus unidades en lugar de amontonarlas en un carril. Los Lightning Strikes de Impundulu son justo la razón de ser de Boitata. Axe Throw inflige cuatro de daño, que es exactamente la Salud de Van Helsing: cuenta con que le darán respuesta y no dependas solo de él para eliminar amenazas. Los Pigs bajan a siete de maná y llenan cada carril de cuerpos con Arrollar: esa es la ronda para la que conviene guardar Forbidden Knowledge, una ronda después.

**Contra los mazos aggro y los que llenan el tablero.** Es el matchup en el que piensa la nota del mulligan cuando dice que conserves Jill: cada vez que recibe daño, cura 2 de tu barrera. Baby Bear castiga a cada atacante que pasa, Jekyll cura lo que importa y los ocho puntos de Tin Woodman dejan una barrera como nueva. No persigas sus unidades una a una con las Tools; estabiliza la barrera, llega a ocho de maná y deja que Forbidden Knowledge se lleve todo el tablero.

**Contra otros mazos de control.** Decide la ventaja de cartas, y este mazo roba más que la mayoría: Spellbook es la carta que hay que proteger y jugar primero. Guarda Hyde para un carril que haya quedado vacío, y reserva Holy Water para una Legendaria cuya habilidad sostenga el mazo rival, como [Mulan](/es/cards/mulan), que repite las habilidades Al revelar de sus aliados, o la [Queen of Hearts](/es/cards/queen-of-hearts), que repite las habilidades Al morir de los suyos.

## Errores que evitar

- **Lanzar Forbidden Knowledge demasiado pronto.** El consejo de la ficha del mazo es esperar a una ronda en la que el rival revele primero, para que sus cartas estén en el tablero cuando se resuelva. Una limpieza sobre un carril vacío son ocho de maná tirados.
- **Dejar las Tools en la mano.** Van Helsing solo las añade si no las tienes. Úsalas en cada combate, aunque sea sobre un objetivo pequeño.
- **Phuong Hoang antes de las curaciones.** Un 2/2 por tres de maná sin nada con lo que crecer es una carta débil; la misma carta, cuando Shahrazad y Spellbook ya están en marcha, es la condición de victoria. La nota del mulligan la sitúa, junto a Shahrazad, entre las cartas que no hay que conservar en la mano inicial.
- **Tratar el robo como un lujo.** La ficha del mazo advierte que "no encontrar Forbidden Knowledge cuando lo necesitas puede ser muy doloroso": Scarecrow, Ali Baba y Spellbook son la forma de encontrarlo, así que juégalos pronto aunque el tablero no lo pida.

## Conquest

El mazo está etiquetado solo para la ladder, pero encaja en una selección de mazos para Conquest: una Legendaria distinta de la de 3 Pigs Mid Range y una sola carta en común, Ali Baba, así que las dos listas se diferencian en doce cartas únicas, Legendaria incluida: más de las 8 que la [Crimson Cup](/es/news/crimson-cup-format-check-in) exige entre cada par de mazos. El [deck builder](/es/deck-builder) cuenta la diferencia en el modo torneo.
`,
  },
  "steam-next-fest-2026": {
    title: "Origins TCG en el Steam Next Fest 2026: fechas, Crimson Cup y cifras",
    metaTitle: "Origins TCG en el Steam Next Fest 2026: fechas",
    excerpt: "Origins TCG en el Steam Next Fest (19–26 de octubre de 2026): la Crimson Cup, la clasificatoria, las cifras oficiales y el paso al Acceso anticipado.",
    faq: [
      {
        q: "¿Cuándo fue el Steam Next Fest de octubre de 2026?",
        a: "Del lunes 19 de octubre a las 10:00, hora del Pacífico (13:00 hora del Este, 18:00 en el Reino Unido y 19:00 en Europa central), al lunes 26 de octubre de 2026. Origins TCG participó con su demo gratuita; al día siguiente, el 27 de octubre, la demo terminó y el juego entró en Acceso anticipado en Steam.",
      },
      {
        q: "¿Cuándo fue el torneo de Origins TCG?",
        a: "Del 19 al 25 de octubre de 2026: cinco clasificatorios de 512 plazas entre el 19 y el 22 (dos AMER, dos EMEA y uno APAC), y después playoffs el 24 y finales el 25. CoachCrono ganó la Crimson Cup el domingo 25 de octubre.",
      },
      {
        q: "¿Se podía participar en un clasificatorio desde Europa?",
        a: "Sí. Koin Games decía que se podía participar en cualquiera de los clasificatorios sin importar dónde vivieras, pero pedía inscribirse solo en los que de verdad se pudieran jugar.",
      },
      {
        q: "¿Costaba algo?",
        a: "No. La demo era gratuita en Steam y la inscripción al torneo se hacía en el Discord oficial. Origins TCG es free-to-compete: todas las cartas competitivas se consiguen jugando. Desde el 27 de octubre de 2026 el juego es free-to-play en Steam, en Acceso anticipado.",
      },
      {
        q: "¿Qué es el formato Conquest?",
        a: "En la Crimson Cup cada jugador presentaba tres mazos, con al menos 8 cartas únicas entre dos mazos cualesquiera. Las listas se mantenían ocultas hasta el top 4: al banear uno de los mazos del rival, solo se veía su Legendaria. En las partidas al mejor de cinco no había ban y había que ganar con los tres mazos. Koin Games probó el formato por primera vez en Big Bob's Playtest Battle, el 28 de agosto.",
      },
    ],
    body: `
## Las dos fechas del festival

- **Steam Next Fest, edición de octubre de 2026: del 19 al 26 de octubre.** El [festival de demos jugables de Valve](https://store.steampowered.com/sale/nextfest) fue del lunes 19 de octubre a las 10:00, hora del Pacífico (13:00 hora del Este, 18:00 en el Reino Unido, 19:00 en Europa central), al lunes 26 de octubre. [Origins TCG](https://store.steampowered.com/app/4429430/Origins_TCG/) participó con su demo gratuita, con la **clasificatoria** ya activa desde el 15 de octubre.
- **Torneo de Origins TCG: del 19 al 25 de octubre.** Koin Games lo llamó "nuestro mayor torneo hasta la fecha": un evento de varios días que pasó por Clasificación → Playoffs → Finales, todo en línea y dentro del juego. Lo ganó **CoachCrono**, el domingo 25 de octubre.

Al día siguiente del festival, el **27 de octubre de 2026**, la demo terminó y Origins TCG entró en **Acceso anticipado** en Steam con la versión 0.8: la cuenta, la colección y el progreso de cada jugador pasaron a la nueva versión.

## El festival en cifras

En la publicación "Thank you for an amazing Steam Next Fest!" del 27 de octubre de 2026, Koin Games dio las cifras oficiales del festival:

- más de **20.000** listas de deseados en Steam;
- **30.000** descargas de la demo;
- más de **300 personas** transmitieron el juego;
- un pico de más de **5.000 espectadores** durante la Crimson Cup, que fue el segundo TCG en Twitch.

## Qué trajo la demo al festival

La gran actualización de la demo que se probó en tres playtests cerrados en agosto (parches [0.6.1](https://store.steampowered.com/news/app/4429430/view/1840944183780414), [0.6.2](https://store.steampowered.com/news/app/4429430/view/1841579228669961) y [0.6.3](https://store.steampowered.com/news/app/4429430/view/1842212951301184), todos recogidos en nuestro [MetaShifting](/es/metashifting)) llegó antes de lo previsto, el [21 de septiembre de 2026](https://store.steampowered.com/news/app/4429430/view/1844115010502611): interfaz y tablero nuevos, un tutorial para coleccionistas, sobres de prueba para abrir, nuevas voces, cambios de equilibrio y la lista provisional de cartas de la Crimson Cup. El progreso se conservó de la demo o del playtest, del que estuviera más avanzado.

Con ella llegaron a la demo los mazos, las cartas y los jefes de los playtests, y la construcción de mazos: cada jugador crea su propio mazo de 25 cartas (una Legendaria más doce cartas, cada una en dos copias). Nuestra [base de datos de cartas](/es/cards) tiene las 122 cartas comprobadas en el juego el 22 de septiembre de 2026.

Koin había anunciado la **clasificatoria** para el inicio del Steam Next Fest, "con recompensas exclusivas" (publicación de Steam del 21 de septiembre), y llegó cuatro días antes, el 15 de octubre. Desde la versión 0.8 la Grandmaster Division está abierta, con su clasificación mundial: todo está en nuestra [guía de la clasificatoria de Origins TCG](/es/guides/origins-tcg-ranked).

## El torneo, paso a paso

1. **Clasificatorios, del 19 al 22 de octubre.** Fueron cinco, de 512 plazas cada uno y con 32 que pasaban de cada uno: AMER el 19 a las 19:00 EST, EMEA el 20 a las 19:00 CEST, AMER el 21 a las 21:00 EST, APAC el 22 a las 19:00 SGT y EMEA el 22 a las 19:00 CEST, más 96 wild cards. El AMER del 19 y el EMEA del 22 se añadieron el 5 de octubre, cuando la imagen oficial del calendario también movió el AMER del 21 a las 21:00 EST con 32 que pasaban en lugar de 64, y las wild cards de 128 a 96 ([nuestro artículo](/es/news/crimson-cup-prizepool-qualifiers)). En palabras de Koin, se podía participar en "CUALQUIERA de los clasificatorios, vivas donde vivas", inscribiéndose solo en los que de verdad se fueran a jugar; se podía uno inscribir en más de uno.
2. **Playoffs y finales, 24 y 25 de octubre.** La fase de playoffs tuvo 256 plazas el día 24 (10:00 EST / 16:00 CEST / 22:00 SGT) y de ella salieron cuatro jugadores para las finales del día 25, a las 10:00 EST (15:00 CET / 22:00 SGT): Europa dejó el horario de verano la noche del 24, mientras que Estados Unidos lo mantiene hasta el 1 de noviembre. Los creadores de contenido recibieron invitaciones wildcard directas a los playoffs.
3. **Formato.** Oficial, según los anuncios del 9 y del 24 de septiembre: **Conquest con tres mazos**, con al menos 8 cartas únicas entre cada par de mazos; las listas se mantuvieron ocultas hasta el top 4, así que al banear uno de los mazos del rival solo se veía su Legendaria. **Partidas al mejor de tres y gran final al mejor de cinco**: al mejor de cinco no había ban y había que ganar con los tres mazos. Los detalles, en [nuestro artículo sobre las reglas](/es/news/crimson-cup-format-check-in).
4. **Check-in.** Se abría dos horas antes de cada clasificatorio y se cerraba cinco minutos antes del inicio, junto con la entrega de mazos; después, una breve ventana por orden de llegada repartía las plazas libres entre quienes estaban en la lista de espera. Sin check-in no se podía jugar.
5. **Qué build se usó.** El torneo se jugó en la demo, solo con las cartas disponibles allí. El último parche de equilibrio antes del torneo, el [parche 0.7](/es/news/patch-0-7), llegó el 29 de septiembre de 2026, tres semanas antes del primer clasificatorio.
6. **Premios.** **Premios por un valor de 10.000 dólares**, en palabras de Koin, repartidos entre dinero, coleccionables y cartas promo exclusivas. El reparto llegó el 5 de octubre: el ganador se llevaba una carta promo Dracula 1/1, dos cases de cajas de sobres y 1.500 dólares en efectivo; el 2.º, una carta promo Dracula 1/8, un case y 750 dólares; 3.º y 4.º, una promo 1/8, dos cajas de sobres y 350 dólares; el top 8, una caja de sobres, una promo 1/8 y 125 dólares; el top 16, una caja de sobres y una carta Finalist Plus; el top 32, diez sobres y una carta Finalist; después 8, 4 y 2 sobres hasta el top 256 ([la tabla completa](/es/news/crimson-cup-prizepool-qualifiers#premios)). El torneo se llamó **Crimson Cup**: el nombre aparece en las imágenes oficiales de Koin, no es un apodo de la comunidad.
7. **Pool de ubicaciones.** Siete ubicaciones quedaron fuera del torneo, "muy dependientes del azar" en palabras de Koin: Junkyard, Cloning Lab, Reflecting Pool, Amplifying Amphitheatre, Giant's Beacon, The Colosseum y Nostradamus' Call. Lo que hace cada ubicación está en nuestra página de [Ubicaciones](/es/locations).
8. **Torneos de práctica.** Antes de la copa, Koin organizó torneos de práctica semanales sin nada en juego, anunciados en Discord, para jugar contra personas reales en lugar de bots.

Las inscripciones se hicieron en el [Discord oficial](https://discord.gg/originstcg).

## Cómo jugar ahora

1. Origins TCG es gratuito en Steam, en Acceso anticipado desde el 27 de octubre de 2026: abre su [página de Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) y juega las misiones, que enseñan los tres carriles y los turnos simultáneos. Si jugaste la demo, tu progreso ya está ahí. Paso a paso: [cómo jugar a Origins TCG en Steam](/es/guides/play-the-demo).
2. Lee [Origins TCG explicado en cinco minutos](/es/guides/origins-tcg-explained) y consulta la [base de datos de cartas](/es/cards): las estadísticas son las del parche del 21 de septiembre, comprobadas carta por carta en el juego el 22 de septiembre, con los cambios del parche 0.7 del 29 de septiembre; las notas de la versión 0.8 (27 de octubre de 2026) no citan cambios en las cartas.
3. Construye tus mazos de Conquest en nuestro [deck builder](/es/deck-builder): avisa si dos mazos tienen la misma Legendaria y cuenta las cartas que cambian entre un mazo y otro. Paso a paso, con mazos reales de la comunidad: [cómo armar tus tres mazos de Conquest](/es/guides/origins-tcg-conquest).
4. Estudia los [mazos publicados por la comunidad](/es/decks): cada lista incluye sus gráficos de composición, las notas del autor, un botón que la abre en el deck builder y el código del juego para pegarlo en Origins. Publica la tuya con una guía para que otros jugadores la valoren.
5. Sigue las [noticias](/es/news): resumimos cada anuncio en menos de un día, con el enlace a la fuente.

## Fuentes

Las publicaciones oficiales en Steam del 4 de agosto, del 25 de agosto, del [9 de septiembre](https://store.steampowered.com/news/app/4429430/view/1843481262690278), del [21 de septiembre](https://store.steampowered.com/news/app/4429430/view/1844115010502611), del [29 de septiembre](https://store.steampowered.com/news/app/4429430/view/1844751498235283), del [5 de octubre](https://store.steampowered.com/news/app/4429430/view/1845383656394214), del [15 de octubre](https://store.steampowered.com/news/app/4429430/view/1846651706679257) ("Ranked is here!") y del 27 de octubre de 2026 ("Thank you for an amazing Steam Next Fest!" y ["Goodbye Demo, Welcome Early Access"](https://store.steampowered.com/news/app/4429430/view/1847286114049982)), y el [calendario del Steam Next Fest](https://store.steampowered.com/sale/nextfest).
`,
  },
  "is-origins-tcg-pay-to-win": {
    title: "¿Origins TCG es pay to win? El free-to-compete, explicado",
    metaTitle: "¿Origins TCG es pay to win? El free-to-compete",
    excerpt: "Koin Games presenta Origins TCG como el primer juego de cartas free-to-compete, sin pay to win. Qué compra de verdad el dinero y las salvedades honestas.",
    faq: [
      {
        q: "¿Origins TCG es gratis?",
        a: "Sí. Es free-to-play en Steam, en Acceso anticipado desde el 27 de octubre de 2026, y free-to-compete: todas las cartas que necesitas para competir se consiguen jugando. Según la página de Steam, seguirá siendo gratuito para jugar y para competir, también después del lanzamiento completo, aunque el Acceso anticipado tendrá algunas funciones premium de pago (\"some premium paid features\").",
      },
      {
        q: "¿Tengo que comprar sobres para ganar?",
        a: "No. Según la página oficial de Steam, compites solo con tu habilidad, sin nada de pay to win. Los sobres de pago contienen versiones de colección de las cartas, limitadas y calificadas digitalmente, no poder extra.",
      },
      {
        q: "Entonces, ¿qué se paga?",
        a: "Productos de colección: versiones de edición limitada de las cartas, numeradas y calificadas, que se venden en sobres, cajas y cases, y que se pueden comprar, vender e intercambiar con otros jugadores.",
      },
      {
        q: "¿Puedo vender mis cartas?",
        a: "Las coleccionables, sí: desde la versión 0.8 del 27 de octubre de 2026, la primera del Acceso anticipado, las cartas coleccionables se compran, se venden y se ponen a la venta en el Mercado de Steam, y lo que obtienes con las ventas va a tu Steam Wallet. Los cosméticos coleccionables que no son cartas todavía no se pueden intercambiar.",
      },
      {
        q: "¿Hay un pase de batalla o impulsos de progresión de pago?",
        a: "No se ha anunciado nada parecido. La página de Steam dice que el Acceso anticipado tendrá \"some premium paid features\", sin detallarlas, y que gastar dinero \"will never unlock stronger cards or give you an advantage in gameplay\". Actualizaremos esta página cuando Koin diga cuáles son.",
      },
    ],
    body: `
## La respuesta corta

No, por diseño. En su página de Steam, Koin Games describe Origins TCG como "el primer TCG free-to-compete", en el que "compites solo con tu habilidad (zero pay-to-win) por cartas limitadas con calificación digital que puedes comprar, vender e intercambiar". Una de las pantallas de carga oficiales lo dice en dos palabras: **zero pay-to-win**. Y desde el Acceso anticipado, que empezó el 27 de octubre de 2026, la página de Steam lo repite: "Spending money will never unlock stronger cards or give you an advantage in gameplay", y el juego "will remain free-to-play and free-to-compete forever", también después del lanzamiento completo.

Esa es la promesa. Esta página explica qué significa en la práctica y dónde quedan dudas honestas.

## Qué significa "free-to-compete"

Origins separa dos cosas que la mayoría de los juegos de cartas digitales mezclan:

1. **Competir.** Todas las cartas que necesitas para construir un mazo competitivo se ganan en el juego. Los mazos del playtest y la [base de datos de cartas](/es/cards) no contienen nada que se consiga pagando.
2. **Coleccionar.** Existen versiones de edición limitada de esas mismas cartas en tiradas numeradas, llegan **calificadas digitalmente** y se pueden comprar, vender e intercambiar. Son cosméticas: una Mulan calificada juega exactamente igual que la Mulan que ganaste.

Así que el sobre por el que pagas es un producto de colección, no un producto de poder. El primero, "Myths & Legends: Alpha Edition", solo se vende en preventa, en sobres de cinco cartas, cajas de 24 sobres y cases de seis cajas, con siete niveles de rareza; consulta [cómo funciona la economía de Origins](/es/guides/collector-economy).

## Frente a otros juegos

En Hearthstone o MTG Arena, los sobres que compras contienen las cartas con las que juegas, así que gastar acorta el camino hacia la colección completa. En Origins, el camino hacia un mazo competitivo es jugar; el gasto compra la vitrina de colección que está al lado. En esa diferencia se apoya la promesa "zero pay-to-win".

## Las salvedades honestas

- **El tiempo sigue siendo un coste.** Las cartas gratuitas se ganan jugando; aún no se ha publicado cuántas partidas hacen falta para completar un mazo competitivo. Lo publicaremos cuando haya cifras que podamos verificar.
- **Detalles pendientes.** La página de Steam anuncia para el Acceso anticipado "some premium paid features", algunas funciones premium de pago, sin decir cuáles. No se han anunciado los precios fuera de la preventa Alpha, las comisiones del mercado más allá de las estándar de Steam ni posibles impulsos de progresión. Nada apunta a un pase de batalla, pero tampoco nada lo descarta.
- **El valor en el mercado no es dinero en efectivo.** Lo que vendes en el Mercado de la Comunidad de Steam se abona en tu Steam Wallet. No está confirmado si los mercados conectados permitirán retirar dinero real.
- **Los sobres son aleatorios.** Entre los descriptores de contenido, la página de Steam indica "In-game purchases" y "Chance based in-game purchases": lo que trae un sobre de colección depende del azar, aunque nunca cambia la fuerza de un mazo.

## Por qué importa para el meta

Como las versiones de colección son cosméticas, una tier list solo tiene que juzgar la carta, nunca la edición, y un mazo publicado en OriginsMeta por un jugador que no ha gastado nada es tan fuerte como el de cualquier otro. Mantendremos esta página al día con cada declaración oficial; fuentes: la página de Steam de Origins TCG (consultada el 28 de octubre de 2026), las pantallas de carga oficiales y los AMA de Koin Games de julio y agosto de 2026.
`,
  },
  "play-the-demo": {
    title: "Cómo descargar y jugar gratis a Origins TCG en Steam",
    metaTitle: "Cómo jugar a Origins TCG en Steam",
    excerpt: "Origins TCG es gratis en Steam en Acceso anticipado desde el 27 de octubre de 2026: requisitos, descarga, idioma, primeras partidas y qué trae la versión 0.8.",
    faq: [
      {
        q: "¿Origins TCG es gratis?",
        a: "Sí. Es free-to-play en Steam, para Windows y macOS, en Acceso anticipado desde el 27 de octubre de 2026. Según la página de Steam, seguirá siendo gratuito para jugar y para competir, durante el Acceso anticipado y después del lanzamiento completo, y el Acceso anticipado tendrá algunas funciones premium de pago (\"some premium paid features\").",
      },
      {
        q: "¿En qué idiomas está disponible?",
        a: "En trece desde el parche 0.7 del 29 de septiembre de 2026: inglés, francés, italiano, alemán, español (España), japonés, coreano, polaco, portugués (Brasil), portugués (Portugal), ruso, chino simplificado y español (Latinoamérica). La página de Steam, consultada el 28 de octubre de 2026, indica los mismos 13 para la interfaz, con audio completo solo en inglés.",
      },
      {
        q: "¿Qué necesito para ejecutarlo?",
        a: "Como mínimo, Windows 10 de 64 bits con un Intel i3-6100 o un AMD FX-6300, 8 GB de RAM, una GTX 750 Ti o una R9 270X y 2 GB de espacio; en Mac, macOS 10.14 o posterior con un Apple M1 o un Intel i5 de doble núcleo y una GPU compatible con Metal.",
      },
      {
        q: "¿Se conserva lo que hice en la demo?",
        a: "Sí. Según Koin Games, la cuenta, la colección, el progreso y todo lo demás pasaron a la versión en Acceso anticipado el 27 de octubre de 2026, y la demo se puede desinstalar.",
      },
      {
        q: "¿Qué trae la versión 0.8?",
        a: "Es la primera del Acceso anticipado (27 de octubre de 2026): abre la Grandmaster Division con su clasificación mundial, anuncia recompensas de edición limitada para los rangos más altos de la primera temporada clasificatoria, muestra en las cartas coleccionables su grado del 1 al 10 y permite comprarlas, venderlas y ponerlas a la venta en el Mercado de Steam. Sus notas no citan cambios en las cartas.",
      },
    ],
    body: `
## Qué incluye

Origins TCG está en Steam en **Acceso anticipado** desde el **27 de octubre de 2026**, gratis (Free To Play), para Windows y macOS. Ese día, con la versión 0.8, terminó la demo, que estaba en Steam desde el 15 de julio de 2026. Koin Games prevé salir del Acceso anticipado "roughly March 17th, 2027", hacia el 17 de marzo de 2027: es una fecha indicativa, que según la página de Steam puede cambiar. El 28 de octubre de 2026 las reseñas de Steam eran positivas: el 100 % de 22, porque la puntuación de la demo se puso a cero con el Acceso anticipado.

Las partidas duran unos siete minutos: los dos jugadores juegan a la vez en tres ubicaciones, sacadas de un conjunto de más de cien que rotan y cambian las reglas del tablero ("a pool of 100+ rotating locations", según la página de Steam). Hay un tutorial, misiones contra jefes con su propia IA y juego en línea, con la clasificatoria.

Idiomas: desde el [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026, el juego admite **13 idiomas**: inglés, francés, italiano, alemán, español (España), japonés, coreano, polaco, portugués (Brasil), portugués (Portugal), ruso, chino simplificado y español (Latinoamérica). La página de Steam, consultada el 28 de octubre de 2026, indica los mismos 13 para la interfaz, con audio completo **solo en inglés**.

## Requisitos

| | Mínimos | Recomendados |
| --- | --- | --- |
| Windows | Windows 10 de 64 bits, Intel i3-6100 o AMD FX-6300, 8 GB de RAM, GTX 750 Ti o R9 270X | Windows 11 de 64 bits, Intel i5-8400, 16 GB de RAM, GTX 1060 |
| macOS | macOS 10.14, Apple M1 o Intel i5 de doble núcleo a 2,5 GHz, GPU compatible con Metal | macOS 12 o posterior, Apple M1 Pro, 16 GB de RAM |
| Espacio | 2 GB | 2 GB |

## Cinco pasos

1. **Instala Steam** e inicia sesión (basta con una cuenta gratuita).
2. **Abre la [página de Origins TCG](https://store.steampowered.com/app/4429430/Origins_TCG/)** en Steam y pulsa el botón para jugar gratis (Free To Play); o busca "Origins TCG" dentro de Steam. Si tenías la demo, tu progreso ya está en esta versión y puedes desinstalar la demo.
3. **Elige el idioma** si Steam no lo ha hecho: clic derecho sobre el juego en tu biblioteca, Propiedades, Idioma. El doblaje está en inglés; los demás idiomas traducen la interfaz y los textos.
4. **Completa el tutorial** y luego las misiones: enseñan los tres carriles, los turnos simultáneos y las palabras clave Al revelar (On Reveal), Al morir (On Death), Primer golpe (First Strike), Ataque doble (Double Attack) y Toque mortal (Deathtouch). Nuestra [guía de cinco minutos](/es/guides/origins-tcg-explained) cuenta lo mismo por escrito.
5. **Juega en línea** y prueba los mazos predefinidos. Cuando quieras más, consulta los [mazos publicados por la comunidad](/es/decks), reconstrúyelos en el [deck builder](/es/deck-builder) y revisa las estadísticas de las cartas en la [base de datos de cartas](/es/cards): son las del parche 0.7 del 29 de septiembre de 2026, y las notas de la versión 0.8 no citan cambios en las cartas.

## Qué trae el Acceso anticipado

Koin Games presenta la versión 0.8 como el final oficial de la demo y el comienzo del último tramo hacia la 1.0 ("our final stretch toward 1.0"), y avisa: "0.8 isn't the finish line".

- **Tu progreso, intacto.** "Your account, collection, progression, and everything else now live in the Early Access version of Origins", escribió Koin en Steam: tu cuenta, tu colección y tu progreso de la demo pasaron al Acceso anticipado. En el Discord oficial, Mawr, Studio Head de Koin Games, añadió que la demo se puede desinstalar.
- **Grandmaster.** Se abre la Grandmaster Division, con la clasificación Grandmaster mundial, y quienes terminen en los rangos más altos la primera temporada clasificatoria del Acceso anticipado recibirán recompensas de edición limitada. La temporada 1 termina el 2 de diciembre de 2026. Todo en nuestra [guía de la clasificatoria](/es/guides/origins-tcg-ranked).
- **Gradación.** Las cartas coleccionables tienen un grado del 1 al 10, que ahora se ve en la carta. Koin lo llama "very much a first pass": un primer paso.
- **Mercado de Steam.** Las cartas coleccionables se pueden comprar, vender y poner a la venta en el Mercado de Steam. Las cartas iniciales del juego son tuyas para siempre; los cosméticos coleccionables que no son cartas todavía no se pueden intercambiar, y lo serán con una actualización futura. Cómo funciona todo esto: [la economía de coleccionismo](/es/guides/collector-economy).
- **Sin cambios en las cartas.** Las notas de la versión 0.8 no citan cambios en las cartas: las estadísticas siguen siendo las del parche 0.7.

## De la demo al Acceso anticipado

- **15 de julio de 2026.** La demo gratuita llega a Steam.
- **21 de septiembre de 2026.** La [primera gran actualización de la demo](https://store.steampowered.com/news/app/4429430/view/1844115010502611): interfaz y tablero nuevos, construcción de mazos y la lista de cartas de la Crimson Cup.
- **29 de septiembre de 2026.** El parche 0.7, el último de equilibrio antes de la Crimson Cup, con los 13 idiomas.
- **15 de octubre de 2026.** Llega la clasificatoria ("Ranked is here!").
- **Del 19 al 26 de octubre de 2026.** El Steam Next Fest, con la Crimson Cup: todo en nuestra [página sobre el Steam Next Fest 2026](/es/guides/steam-next-fest-2026).
- **27 de octubre de 2026.** Termina la demo y Origins TCG entra en Acceso anticipado con la versión 0.8.

Fuentes: la [página de Origins TCG en Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) (consultada el 28 de octubre de 2026), la publicación ["Goodbye Demo, Welcome Early Access"](https://store.steampowered.com/news/app/4429430/view/1847286114049982) en Steam y las notas de la versión 0.8 en el Discord oficial (27 de octubre de 2026), y las publicaciones oficiales en Steam del 16 de julio, del 21 y del 29 de septiembre y del 15 de octubre de 2026.
`,
  },
  "origins-tcg-kickstarter": {
    title: "Kickstarter de Origins TCG: niveles, promos, cifras y fechas de la Alpha Edition",
    metaTitle: "Kickstarter de Origins TCG: niveles y promos de la Alpha",
    excerpt: "El Kickstarter de la Alpha Edition de Origins TCG está abierto hasta el 2 de diciembre de 2026: 1.060.637 dólares de 3.559 patrocinadores el 29 de noviembre.",
    faq: [
      {
        q: "¿Cuándo empezó el Kickstarter de Origins TCG?",
        a: "El 27 de octubre de 2026: ese día Koin Games lo anunció en Steam (“The Origins Kickstarter is LIVE”). La fecha la había dado el CEO de Koin Games, Tim Jooste, en X el 17 de septiembre de 2026 (“back the Alpha Edition Kickstarter (Oct 27th)”), y el menú principal de la demo la mostraba como “Coming soon – Oct 27”, junto a “Preregister for 15% off”.",
      },
      {
        q: "¿Qué te da el depósito de 1 dólar?",
        a: "El estatus VIP, con un 15 % de descuento en el lanzamiento. La página oficial indica que el depósito es totalmente reembolsable antes del lanzamiento.",
      },
      {
        q: "¿Qué es la Alpha Edition?",
        a: "Origins Myths & Legends Alpha Edition: sobres de coleccionista de 5 cartas con al menos una Rara o superior garantizada, cajas de 24 sobres y cases de 6 cajas. Las cajas y los cases solo se venden en preventa y la tirada no se repetirá.",
      },
      {
        q: "¿Tengo que apoyar el Kickstarter para competir?",
        a: "No. Origins es free-to-compete: las partidas clasificatorias no requieren ninguna compra y el juego es free-to-play en Steam. El Kickstarter trata sobre el coleccionismo, no sobre el poder.",
      },
      {
        q: "¿Dónde se intercambian las cartas?",
        a: "En el Mercado de la Comunidad de Steam y en sus mercados conectados, según la página oficial. La apertura de sobres en dispositivos móviles está prevista para 2027.",
      },
      {
        q: "¿Qué es la Alpha Alt-Art Promo Box?",
        a: "Una caja de cartas con ilustración alternativa exclusivas del Kickstarter, en todos los niveles desde Apprentice. Empezó con Van Helsing y creció con los stretch goals; desde el 27 de noviembre de 2026 contiene las 21 promos, sea cual sea la cifra que alcance la campaña. Koin escribe que estas cartas no volverán a distribuirse después de la campaña. La campaña cierra el 2 de diciembre de 2026.",
      },
      {
        q: "¿Cuándo se pueden abrir los sobres de la Alpha Edition?",
        a: "En febrero de 2027, el día en que el set completo de Myths & Legends llega al juego, según el CEO de Koin Games en el Discord oficial; el día exacto no se ha anunciado. El Collector Pass empieza antes, con la actualización 0.9 del 8 de diciembre de 2026.",
      },
    ],
    body: `## La fecha: 27 de octubre, confirmada por Koin Games {#fecha}

El Kickstarter de la **Myths & Legends Alpha Edition** está abierto desde el **27 de octubre de 2026**: ese día Koin Games lo anunció en Steam con la publicación "The Origins Kickstarter is LIVE". El Alpha Set "Myths & Legends", exclusivo del Kickstarter, tiene 218 cartas que Koin irá publicando a lo largo del Acceso anticipado ("that we'll gradually release throughout early access"). La fecha la había dado el CEO de Koin Games, **Tim Jooste**, que escribió "back the Alpha Edition Kickstarter (Oct 27th)" en una [publicación en X del 17 de septiembre de 2026](https://x.com/TimothyJooste/status/2100700207285445011), compartida por la cuenta del estudio; el **25 de septiembre de 2026** el menú principal de la demo mostraba el recuadro del Kickstarter con **"Coming soon – Oct 27"** y **"Preregister for 15% off"**, mientras la pantalla de carga anunciaba la Alpha Edition.

*Actualización del 29 de noviembre de 2026: desde el 27 de noviembre [las 21 promos](/es/guides/origins-tcg-kickstarter#promos-alpha) están en la Promo Box en todos los niveles desde Apprentice, cada patrocinador recibe una carta Prestige Points y los niveles Myth vuelven a estar limitados a 10 por personaje. También añadimos [las cifras](/es/guides/origins-tcg-kickstarter#cifras) del 29 de noviembre y el mes en que se abren los sobres, febrero de 2027. Los detalles, en [nuestro artículo](/es/news/kickstarter-final-week-promo-box-prestige-points).*

*Actualización del 9 de noviembre de 2026: añadimos [la campaña en cifras](/es/guides/origins-tcg-kickstarter#cifras), leídas en la página de la campaña: 1.018.433 dólares de 2.872 patrocinadores.*

*Actualización del 30 de octubre de 2026: añadimos [las promos Alpha y los stretch goals](/es/guides/origins-tcg-kickstarter#promos-alpha), con las imágenes oficiales de Koin, y la fecha de cierre de la campaña, el 2 de diciembre de 2026.*

*Actualización del 28 de octubre de 2026: la campaña está abierta desde el 27 de octubre, el mismo día en que terminó la demo y Origins TCG entró en Acceso anticipado en Steam. La actualización del 28 de septiembre había añadido la confirmación de la fecha por parte del CEO de Koin Games; la del 25 de septiembre, la fecha que mostraba la demo, los temas del AMA según el anuncio oficial y la cronología corregida.*

## La campaña en cifras {#cifras}

| Dato | 29 de noviembre de 2026 |
| --- | --- |
| Recaudado | 1.060.637 dólares |
| Patrocinadores | 3.559 |
| Stretch goals superados | todos hasta 1.000.000 de dólares (la versión móvil llega antes) |
| Promo Box | las 21 promos, desde el 27 de noviembre |
| Cierre | 2 de diciembre de 2026, 08:01 UTC |

Son las cifras de la [página de la campaña](https://www.kickstarter.com/projects/koingames/origins-trading-card-game-alpha-edition) el 29 de noviembre de 2026 a las 14:10, hora de Italia (13:10 UTC), y cambian cada día. Los stretch goals están en la [tabla de más abajo](/es/guides/origins-tcg-kickstarter#promos-alpha).

## Lo que se ha anunciado

Koin Games tiene una página oficial de **Kickstarter Early Access** en [founder.origins-tcg.com](https://founder.origins-tcg.com). El **10 de septiembre de 2026**, el equipo respondió preguntas sobre la campaña en un AMA en el Discord oficial; el anuncio del día siguiente enumera los temas: calificación digital, rareza de las cartas, cómo funciona el intercambio, cartas con errores, God packs, cartas 1/1 de torneo, qué es el set Alpha, los niveles del Kickstarter y cómo hacerte VIP con un 15 % de descuento. Nuestra [noticia sobre el AMA](/es/news/kickstarter-ama-pre-registration) lo resume.

## Prerregistro: 15 % de descuento por 1 dólar

- Hacerte **VIP** con un **depósito de 1 dólar** desbloquea un **15 % de descuento en el lanzamiento**.
- El depósito es **totalmente reembolsable antes del lanzamiento**, como indica dos veces la página oficial.
- El prerregistro no te compromete a apoyar la campaña: solo reserva el precio early bird.

## La Alpha Edition

La línea de productos se llama **Origins Myths & Legends Alpha Edition**:

| Producto | Contenido |
| --- | --- |
| Sobre de coleccionista | 5 cartas coleccionables, al menos una Rara o superior garantizada |
| Caja de sobres | 24 sobres de coleccionista |
| Case de sobres | 6 cajas de sobres |

En la Alpha Edition, **las cajas y los cases solo se venden en preventa**: cuando se termine esa tirada, no se producirán más cajas ni cases Alpha. Es la misma lógica que la de una tirada de primera edición en los juegos de cartas físicos, aplicada a una colección digital.

## Las promos Alpha y los stretch goals {#promos-alpha}

Las cartas promo de la Alpha Edition tienen **ilustraciones alternativas**, distintas de las de las cartas del juego, y Koin las muestra en su estuche de calificación. El 30 de octubre de 2026 Koin Games añadió las imágenes a su media kit para creadores, y la página de la campaña indica qué nivel incluye cada promo. La **Alpha Alt-Art Promo Box**, en todos los niveles desde Apprentice, empezó con un Van Helsing con ilustración alternativa y fue sumando cartas con los stretch goals, y desde el 27 de noviembre de 2026 contiene las 21 promos, sea cual sea el total final; Koin escribe que estas cartas "no volverán a distribuirse nunca después de que termine este Kickstarter". Los demás stretch goals tienen que ver con el juego:

| Stretch goal | Qué añade |
| --- | --- |
| Desde el lanzamiento | Van Helsing en la Alt-Art Promo Box |
| 100.000 dólares | Sherlock |
| 250.000 dólares | Watson |
| 500.000 dólares | Queen of Hearts |
| 750.000 dólares | Mulan |
| 1.000.000 de dólares | La versión móvil llega antes |
| 1.250.000 dólares | Dracula |
| 1.500.000 dólares | Sheriff of Nottingham |
| 1.750.000 dólares | Boogeyman |
| 2.000.000 de dólares | El modo Draft entra en el roadmap |
| 2.250.000 dólares | Jekyll & Hyde |
| 2.500.000 dólares | Goldi |
| 2.750.000 dólares | Sandman |
| 3.000.000 de dólares | El modo Conquest entra en el roadmap |
| 3.250.000 dólares | Moby |
| 3.500.000 dólares | Scarecrow |
| 3.750.000 dólares | Roo |
| 4.000.000 de dólares | Origins Radio, música personalizada en las partidas |
| 4.250.000 dólares | Mary y Baby Bear |
| 4.500.000 dólares | Three Blind Mice y Bagheera |
| 4.750.000 dólares | Shield Maiden y Red Knight |
| 5.000.000 de dólares | Mascotas coleccionables |

El 27 de noviembre de 2026 Koin puso en la caja las 21 promos de la tabla, sin esperar a los stretch goals; el 29 de noviembre la campaña había superado los de hasta 1.000.000 de dólares, y los que tienen que ver con el juego siguen dependiendo del total. Los niveles añaden más promos: las Golden Slab Promos desde Hero, el set de El mago de Oz desde Icon, los retratos numerados en los niveles Myth, otra vez limitados a 10 por personaje desde el 27 de noviembre, y los firmados en los niveles Legend. Aquí están, con las imágenes que ha publicado Koin.

## Intercambio y propiedad

Las cartas se pueden comprar, vender e intercambiar en el **Mercado de la Comunidad de Steam** y en sus mercados conectados. A principios de este año, Koin se pasó al mercado de Steam en lugar de usar un sistema on-chain independiente. La apertura de sobres en dispositivos móviles está prevista para **2027**.

## El free-to-compete sigue siendo gratis

Con el Kickstarter se compran coleccionables, no fuerza: en Origins, las partidas clasificatorias no requieren ninguna compra y el juego es free-to-play en Steam. Consulta [¿Origins TCG es pay to win?](/es/guides/is-origins-tcg-pay-to-win) para ver cómo se mantienen separadas la parte competitiva y la de colección.

## Cronología

- 15 de julio de 2026: demo gratuita en Steam.
- 21 de septiembre de 2026: primera gran actualización de la demo.
- 15 de octubre de 2026: la clasificatoria llega a la demo.
- Del 19 al 26 de octubre de 2026: Steam Next Fest, con la Crimson Cup (del 19 al 25 de octubre).
- 27 de octubre de 2026: fin de la demo y Acceso anticipado en Steam, con la versión 0.8; abre el Kickstarter de la Alpha Edition (fecha anunciada por el CEO de Koin Games el 17 de septiembre).
- 2 de diciembre de 2026: cierra el Kickstarter, a las 08:01 UTC, según la página de la campaña.
- 8 de diciembre de 2026: actualización 0.9, con el Collector Pass y Prestige.
- Febrero de 2027: el set completo de Myths & Legends llega al juego, y con él los sobres, incluidos los de la Alpha Edition (el CEO de Koin Games en el Discord oficial).
- Hacia el 17 de marzo de 2027: versión 1.0, según la página de Steam (fecha indicativa).
- 2027: versión móvil.

## Qué hacer ahora

1. Juega gratis a Origins TCG en Steam, en Acceso anticipado desde el 27 de octubre de 2026.
2. Si quieres el descuento de lanzamiento, [haz el prerregistro en founder.origins-tcg.com](https://founder.origins-tcg.com) con el depósito reembolsable.
3. Sigue el Discord oficial para las novedades de la campaña.

Fuentes: [página oficial de prerregistro](https://founder.origins-tcg.com), [página de Steam](https://store.steampowered.com/app/4429430/Origins_TCG/), el anuncio del AMA en el Discord oficial (11 de septiembre de 2026), la [publicación del CEO de Koin Games en X](https://x.com/TimothyJooste/status/2100700207285445011) (17 de septiembre de 2026), el menú principal de la demo (consultado el 25 de septiembre de 2026) y la publicación "The Origins Kickstarter is LIVE" de Koin Games en Steam (27 de octubre de 2026).`,
  },
  "origins-tcg-explained": {
    title: "Origins TCG explicado en cinco minutos",
    excerpt: "Qué es Origins TCG, cómo funciona una partida en tres carriles con turnos simultáneos, qué significa free-to-compete y cómo jugar gratis hoy en Steam.",
    faq: [
      {
        q: "¿Qué es Origins TCG?",
        a: "Un juego de cartas coleccionables digital de Koin Games, un estudio con sede en Tampa (Florida) fundado en 2021. Sus personajes son leyendas de dominio público —Robin Hood, Mulan, Queen of Hearts, Dracula y muchas más— reinventadas en un único mundo original.",
      },
      {
        q: "¿Cuánto dura una partida?",
        a: "Unos siete minutos. Los dos jugadores actúan a la vez en tres carriles, así que nadie espera el turno del rival.",
      },
      {
        q: "¿Cuántas cartas tiene un mazo?",
        a: "Veinticinco, y cada mazo se construye en torno a una Legendaria con una habilidad característica. Mulan repite las habilidades Al revelar de tus aliados; Queen of Hearts, las Al morir.",
      },
      {
        q: "¿Puedo jugar gratis a Origins TCG?",
        a: "Sí. Es free-to-play en Steam, en Acceso anticipado desde el 27 de octubre de 2026, e incluye el tutorial, misiones contra jefes con su propia IA y juego en línea. Todas las cartas que necesitas para jugar a nivel competitivo se consiguen jugando: según la página de Steam, gastar dinero nunca desbloquea cartas más fuertes ni da ventaja en la partida.",
      },
    ],
    body: `
## Qué es

Origins TCG es un juego de cartas coleccionables digital de **Koin Games**, un estudio con sede en Tampa (Florida) fundado en 2021 por veteranos del sector. Sus personajes son leyendas de dominio público reinventadas en un único mundo original: Robin Hood, Mulan, Queen of Hearts, Winnie-the-Pooh, King Arthur, Dracula y muchas más.

La propuesta es el **free-to-compete**: todas las cartas que necesitas para jugar a nivel competitivo se consiguen jugando. El dinero compra versiones coleccionables de las cartas, que se pueden calificar, intercambiar y vender. Los desarrolladores lo llaman "zero pay-to-win", y la página de Steam lo repite: "Spending money will never unlock stronger cards or give you an advantage in gameplay".

## Cómo funciona una partida

- **Tres carriles.** Te enfrentas a tu rival en tres tableros a la vez. Cada carril tiene su propia ubicación, sacada de un conjunto de más de cien que rotan y cambian las reglas de ese tablero.
- **Turnos simultáneos.** Los dos jugadores actúan a la vez, así que no hay esperas. Una partida dura unos siete minutos.
- **Las cartas atacan.** A diferencia de los juegos que solo "cuentan carriles", aquí las unidades luchan entre sí: el Poder es el daño que haces y la Salud, el que aguantas.
- **Palabras clave.** El juego usa, entre otras, Al revelar (On Reveal) —se activa cuando se juega la carta—, Al morir (On Death), Primer golpe (First Strike), Ataque doble (Double Attack) y Toque mortal (Deathtouch).
- **Una Legendaria lidera el mazo.** Los mazos tienen 25 cartas y cada uno se construye en torno a una carta Legendaria con una habilidad característica: Mulan repite las habilidades Al revelar de tus aliados; Queen of Hearts, las Al morir. Hay quince: [las 15 Legendarias, carta por carta](/es/guides/origins-tcg-legendaries).

## Modos

El juego tiene un tutorial, misiones contra jefes con su propia IA y juego en línea. La **clasificatoria**, que el parche 0.6.1 del playtest ya había probado en agosto de 2026, llegó a la demo el 15 de octubre: divisiones, una clasificación mundial y los Puntos de Victoria, y desde la versión 0.8 del 27 de octubre la Grandmaster Division está abierta. Todo en nuestra [guía de la clasificatoria de Origins TCG](/es/guides/origins-tcg-ranked).

## Cómo jugar hoy

1. Origins TCG es gratuito en Steam, en Acceso anticipado desde el 27 de octubre de 2026: abre su [página de Steam](https://store.steampowered.com/app/4429430/Origins_TCG/) y pulsa el botón para jugar gratis. Si jugaste la demo, tu cuenta, tu colección y tu progreso ya están en esta versión.
2. Únete al [Discord oficial](https://discord.gg/originstcg) para los torneos, los AMA con el equipo y las novedades del juego.
3. Desde el [parche 0.7](/es/news/patch-0-7) del 29 de septiembre de 2026, el juego admite 13 idiomas: inglés, francés, italiano, alemán, español (España), japonés, coreano, polaco, portugués (Brasil), portugués (Portugal), ruso, chino simplificado y español (Latinoamérica). La página de Steam, consultada el 28 de octubre de 2026, indica los mismos 13 para la interfaz, con audio completo solo en inglés. La versión móvil está prevista para 2027.

## Hacia dónde va el juego

Origins TCG está en Acceso anticipado desde el 27 de octubre de 2026, con la versión 0.8, y Koin Games prevé la versión 1.0 hacia el 17 de marzo de 2027, según la página de Steam: una fecha indicativa, que puede cambiar. Antes, la demo recibió su primera gran actualización el 21 de septiembre de 2026 y el parche 0.7, el último de equilibrio antes del torneo, el 29 de septiembre; la clasificatoria llegó el 15 de octubre y el mayor torneo del estudio hasta la fecha, la Crimson Cup, se jugó del 19 al 25 de octubre, durante el Steam Next Fest. El Kickstarter de la Alpha Edition está abierto desde el 27 de octubre de 2026. Consulta el [roadmap](/es/guides/roadmap-and-dates) y nuestra [guía del Kickstarter](/es/guides/origins-tcg-kickstarter).
`,
  },
  "roadmap-and-dates": {
    title: "Roadmap y fechas: del Acceso anticipado a la versión 1.0",
    metaTitle: "Origins TCG: roadmap y fechas de lanzamiento",
    excerpt: "Todas las fechas confirmadas de Origins TCG: de la primera publicación en Steam a la demo, el Acceso anticipado del 27 de octubre de 2026 y la versión 1.0.",
    faq: [
      {
        q: "¿Cuándo sale Origins TCG en Steam?",
        a: "Ya está: Origins TCG es gratuito en Steam en Acceso anticipado desde el 27 de octubre de 2026, con la versión 0.8. Koin Games prevé salir del Acceso anticipado con la versión 1.0 hacia el 17 de marzo de 2027 (\"roughly March 17th, 2027\", según la página de Steam): una fecha indicativa, que puede cambiar.",
      },
      {
        q: "¿Cuándo fue la Crimson Cup?",
        a: "Del 19 al 25 de octubre de 2026, durante el Steam Next Fest: cinco clasificatorios regionales del 19 al 22, y después playoffs el 24 y finales el 25, que ganó CoachCrono. Los premios, por un valor de 10.000 dólares, incluían una carta promocional 1/1 exclusiva.",
      },
      {
        q: "¿Hay una versión móvil de Origins TCG?",
        a: "Todavía no. La versión móvil y la apertura de sobres desde el teléfono están anunciadas para 2027. El juego tuvo un soft launch en el App Store en algunas regiones en noviembre de 2025, antes de que el estudio llevara el intercambio de cartas a Steam.",
      },
      {
        q: "¿Cuándo salió la demo gratuita?",
        a: "Entre el 15 y el 16 de julio de 2026, en Steam, con coleccionables exclusivos para sus jugadores. La demo terminó el 27 de octubre de 2026, cuando el juego entró en Acceso anticipado: la cuenta, la colección y el progreso pasaron a la nueva versión.",
      },
    ],
    body: `
## Antes de la demo

- **Agosto de 2025.** Koin Games e Immutable anuncian "Project O", un TCG competitivo pensado para dispositivos móviles con propiedad real de las cartas.
- **Noviembre de 2025.** Soft launch en el App Store en algunas regiones (versión 0.1.0).
- **Principios de 2026.** El estudio lleva el intercambio de cartas al mercado de Steam y abandona el modelo on-chain independiente.
- **Marzo de 2026.** El CEO aparece grabado con cartas físicas de metal. No se ha anunciado ningún producto ni fecha.

## 2026, mes a mes

| Fecha | Qué pasó |
| --- | --- |
| 6 de mayo | Se publica la página de Steam y se abre la lista de deseados |
| 3 de junio | El Discord oficial se abre a todo el mundo |
| 15–16 de julio | Demo gratuita en Steam con coleccionables exclusivos |
| 21 de julio | Primeras cifras: más de 1.000 jugadores, más de 13.000 partidas y una mediana de juego de 1h51m |
| 22 de julio | AMA con el CEO, Tim Jooste, y el jefe de diseño, Kevin Lambert |
| 24 de julio | Primer torneo de la demo |
| 24–26 de julio | Origins en la Card Party de Fort Lauderdale |
| 7 de agosto | Primer playtest de la "Demo 2.0": 5 mazos nuevos, más de 70 cartas y construcción de mazos |
| 14 de agosto | [Parche 0.6.1](https://store.steampowered.com/news/app/4429430/view/1840944183780414): ladder clasificatoria en el playtest |
| 19 de agosto | AMA sobre el Creator Program |
| 21 de agosto | [Parche 0.6.2](https://store.steampowered.com/news/app/4429430/view/1841579228669961): 23 cartas reequilibradas |
| 27 de agosto | [Parche 0.6.3](https://store.steampowered.com/news/app/4429430/view/1842212951301184) |
| 28 de agosto | Big Bob's Playtest Battle, primer torneo Conquest, más de 130 inscritos |
| 9 de septiembre | [Anunciado el torneo del Next Fest](https://store.steampowered.com/news/app/4429430/view/1843481262690278) |
| 10 de septiembre | AMA sobre el Kickstarter en el Discord oficial: Alpha Edition, rarezas, calificación, intercambio, descuento VIP |
| 17 de septiembre | [El CEO de Koin Games da la fecha del Kickstarter](https://x.com/TimothyJooste/status/2100700207285445011): la campaña de la Alpha Edition empieza el 27 de octubre |
| 21 de septiembre | [Primera gran actualización de la demo](https://store.steampowered.com/news/app/4429430/view/1844115010502611): interfaz y tablero nuevos, tutorial para coleccionistas, sobres de prueba, cambios de equilibrio, lista provisional de cartas de la Crimson Cup |
| 24 de septiembre | [Reglas de la Crimson Cup](/es/news/crimson-cup-format-check-in): Conquest con tres mazos, check-in |
| 29 de septiembre | [Parche 0.7](/es/news/patch-0-7), el último de equilibrio antes de la Crimson Cup: rework de Twister Toss, Bagheera, Mind Palace y Spellbook cuestan uno más, las ubicaciones tienen rareza, 13 idiomas |
| 15 de octubre | ["Ranked is here!"](https://store.steampowered.com/news/app/4429430/view/1846651706679257): la clasificatoria llega a la demo |
| 19–26 de octubre | Steam Next Fest: más de 20.000 listas de deseados y 30.000 descargas de la demo, según Koin Games |
| 19–25 de octubre | La Crimson Cup, el torneo del Steam Next Fest, con premios por un valor de 10.000 dólares: la gana CoachCrono el 25 |
| 27 de octubre | [Fin de la demo y Acceso anticipado en Steam](https://store.steampowered.com/news/app/4429430/view/1847286114049982) con la versión 0.8: Grandmaster Division abierta, gradación visible en las cartas, cartas coleccionables en el Mercado de Steam. Ese mismo día abre el Kickstarter de la Alpha Edition |
| 4 de noviembre | [Notas del parche](/es/news/balance-patch-1104-cyber-queen): diez cartas reequilibradas, Cyber Queen es el jefe n.º 11 |
| 6 de noviembre | [AMA de la hoja de ruta](/es/news/origins-tcg-roadmap-ama-recap) en el Discord oficial: el plan del Acceso anticipado hasta febrero |
| 10 de noviembre | [Parche 0.8.2](/es/news/patch-notes-0-8-2): exploits de la clasificatoria cerrados, menos desconexiones, mejor emparejamiento para quien empieza en PvP; ningún cambio en las cartas |
| 17 de noviembre | [Parche de equilibrio](/es/news/balance-patch-1117-sherwood-forest): nueve cartas reequilibradas, Dr. Frank cuesta 5, Sherwood Forest pasa a rara |
| 23 de noviembre | [Parche de equilibrio](/es/news/balance-patch-1123-harvest-bowl) antes de la Harvest Bowl: Glinda y Sandman pierden 1 de Salud, Sorcerer's Apprentice cuesta 6, la generación aleatoria ya no crea Legendarias |

## Lo que viene

- **Kickstarter de la Alpha Edition.** Abierto desde el 27 de octubre de 2026: el Alpha Set "Myths & Legends", exclusivo del Kickstarter, tiene 218 cartas que Koin irá publicando a lo largo del Acceso anticipado. Todo lo que hay que saber, en nuestra [guía del Kickstarter](/es/guides/origins-tcg-kickstarter).
- **28–29 de noviembre de 2026.** La Harvest Bowl, el torneo de noviembre de Koin Games para el Acceso anticipado: el sábado, dos clasificatorias de doble eliminación de 512 jugadores; el domingo, la jornada final con los 128 mejores, con un mazo más un banquillo de 3 cartas, jugada en OriginsMeta. Horarios, reglas e inscripción en [nuestra página de la Harvest Bowl](/es/events/harvest-bowl).
- **2 de diciembre de 2026.** Empieza la Season 2: se eliminan las recompensas de la demo y de las misiones, las de la clasificatoria ya no se pueden obtener y Van Helsing sale de la rotación, según la [guía de Koin sobre el coleccionismo](/es/news/origins-tcg-collecting-guide-season-2). Ese mismo día cierra el Kickstarter.
- **8 de diciembre de 2026.** [Actualización 0.9](/es/news/patch-notes-0-9), la primera gran actualización: 12 cartas nuevas con la Legendaria Beowulf, 20 ubicaciones nuevas, Collector Pass, Prestige y Marketplace. Koin la retrasó desde el 3 de diciembre para que todos los patrocinadores del Kickstarter empiecen desde el primer día ([State of Origins](/es/news/state-of-origins-november-2026)). Desde diciembre, los torneos de Koin se juegan en su propio sitio, sin límite de jugadores. Sigue una temporada hasta mediados de enero y otra de mediados de enero a febrero.
- **16 de diciembre de 2026.** [Parche 0.9.1](/es/news/patch-notes-1216-phantom-cinderella): dos mazos nuevos liderados por Cinderella y Phantom of the Opera, 19 cartas cambiadas y cinco ubicaciones nuevas. El Christmas Clash del 17 al 20 de diciembre se juega con él.
- **Febrero de 2027.** El set completo Myths and Legends, unas 218 cartas, con todas las recompensas del Kickstarter; la edición estándar llega a las tiendas.
- **Final del Acceso anticipado.** El Myths and Legends Open, para quienes se clasifiquen con los torneos mensuales.
- **Hacia el 17 de marzo de 2027.** Versión 1.0 y fin del Acceso anticipado, según la página de Steam ("roughly March 17th, 2027"): una fecha indicativa, que puede cambiar.
- **2027.** Versión móvil y apertura de sobres desde el teléfono. En el AMA del 6 de noviembre Koin dijo que el trabajo en móvil empieza ahora, sin fecha. En los AMA, el equipo ha descrito un lanzamiento completo con el elenco entero de cartas Legendarias, entre ellas King Arthur, Dracula, Winnie-the-Pooh, Alice, Beowulf, Cinderella, Sweeney Todd, Frankenstein y Sherlock Holmes.

Las fechas proceden de las publicaciones oficiales en Steam, de la página de Steam del juego (consultada el 28 de octubre de 2026), del Discord del estudio y, para la fecha del Kickstarter, de la publicación del CEO de Koin Games. Las fechas desde noviembre de 2026 vienen del [AMA de la hoja de ruta del 6 de noviembre](/es/news/origins-tcg-roadmap-ama-recap) y pueden cambiar. Actualizamos esta página cuando cambian.
`,
  },
  "collector-economy": {
    title: "Dos formas de coleccionar: cómo funciona la economía de Origins",
    metaTitle: "Cómo funciona el coleccionismo en Origins TCG",
    excerpt: "Las cartas competitivas son gratis. Las de colección son limitadas, calificadas e intercambiables en Steam. Esto es lo que está confirmado y lo que no.",
    faq: [
      {
        q: "¿Las cartas de colección hacen más fuerte un mazo?",
        a: "No. Todas las cartas competitivas se ganan en el juego, y las versiones de colección son ediciones limitadas de esas mismas cartas: están numeradas, calificadas digitalmente y se pueden intercambiar, pero en la partida funcionan exactamente igual.",
      },
      {
        q: "¿Qué es la Alpha Edition?",
        a: "Myths & Legends: Alpha Edition es la primera edición de colección y solo se vende en preventa: sobres de cinco cartas, cajas de 24 sobres y cases de seis cajas, con siete niveles de rareza, de la Collectible Card (en cada sobre) a la Storybook (1 de cada 1.200 sobres), según la página oficial de prerregistro. Cuando se termina la tirada, no se producen más cajas Alpha.",
      },
      {
        q: "¿Dónde se pueden intercambiar las cartas de Origins?",
        a: "En el Mercado de Steam: desde la versión 0.8 del 27 de octubre de 2026, la primera del Acceso anticipado, las cartas coleccionables se compran, se venden y se ponen a la venta allí. Las cartas iniciales del juego son tuyas para siempre; los cosméticos coleccionables que no son cartas todavía no se pueden intercambiar, y lo serán con una actualización futura.",
      },
      {
        q: "¿Qué es un God pack?",
        a: "Un sobre raro en el que todas las cartas son Legendarias o superiores. Las versiones de colección también llevan una calificación: en la Card Party de julio de 2026, el equipo regalaba un Slab a quien sacara una Alternate Art 10/10.",
      },
    ],
    body: `
## La separación

Origins separa dos cosas que la mayoría de los juegos de cartas mezclan:

1. **Jugar.** Todas las cartas competitivas se ganan en el juego. Nada de lo que compras hace más fuerte tu mazo.
2. **Coleccionar.** Las versiones de edición limitada de las cartas existen en tiradas numeradas, llegan **calificadas digitalmente** y se pueden comprar, vender e intercambiar con otros jugadores.

Las propias pantallas de carga del estudio lo llaman "real collecting in digital" y "two ways to collect".

## Lo que está confirmado

- **Cartas calificadas.** Las versiones de colección llevan una calificación; en la Card Party de julio, el equipo regalaba un Slab a quien sacara una **Alternate Art 10/10**. Existen calificaciones más bajas y series distintas, con valores diferentes. Desde la versión 0.8 del 27 de octubre de 2026, el grado de cada carta coleccionable, del 1 al 10, se ve en la carta: Koin lo llama "very much a first pass", un primer paso.
- **God packs.** Sobres raros en los que todas las cartas son Legendarias o superiores.
- **Alpha Edition.** La primera edición de colección, "Myths & Legends: Alpha Edition", solo se vende en preventa: sobres de cinco cartas, cajas de 24 sobres y cases de seis cajas, con siete niveles de rareza, de la Collectible Card (en cada sobre) a la Storybook (1 de cada 1.200 sobres), según la [página oficial de prerregistro](https://founder.origins-tcg.com). Cuando se termina la tirada, no se producen más cajas Alpha. El set Alpha fue uno de los temas del AMA sobre el Kickstarter del 10 de septiembre de 2026 en el Discord oficial.
- **Intercambio en Steam.** Desde la versión 0.8 del 27 de octubre de 2026, la primera del Acceso anticipado, las cartas coleccionables se compran, se venden y se ponen a la venta en el Mercado de Steam. Las cartas iniciales del juego son tuyas para siempre; los cosméticos coleccionables que no son cartas todavía no son intercambiables: lo serán con una actualización futura.
- **Versión móvil, más adelante.** La apertura de sobres desde el teléfono está prevista para 2027.

## Lo que aún no está confirmado

- Los precios en euros de sobres y cajas fuera de la preventa Alpha.
- Las comisiones del mercado más allá de las estándar de Steam.
- Cuándo se podrán intercambiar los cosméticos coleccionables que no son cartas.
- Si las cartas físicas de metal que mostró el CEO en marzo de 2026 llegarán a venderse.

## Por qué importa para el meta

Como las cartas de colección son cosméticas, una tier list solo tiene que fijarse en la carta, nunca en la versión. OriginsMeta seguirá los precios del Mercado de Steam desde el primer día en que haya artículos a la venta, para que el coleccionismo cuente con los mismos datos que el juego.
`,
  },
  "streaming-tools": {
    title: "Directos de Origins TCG: overlay para OBS y comando !deck en el chat",
    metaTitle: "Overlay de OBS y comando !deck para Origins TCG",
    excerpt: "Herramientas gratis para hacer directos de Origins TCG: overlay para OBS con tu mazo, comando !deck para el chat de Twitch, enlaces cortos e insignia LIVE.",
    faq: [
      { q: "¿Tengo que instalar algo?", a: "No. El overlay es una página web que añades a OBS como fuente de navegador, y el comando del chat es una línea para el bot de tu canal de Twitch que apunta a OriginsMeta." },
      { q: "¿Con qué bots funciona el comando !deck?", a: "Nightbot, StreamElements y Fossabot. En tu cuenta de OriginsMeta tienes la línea lista para cada uno, con tu enlace ya dentro." },
      { q: "¿Qué tamaño debe tener el overlay en OBS?", a: "360 × 1000 píxeles para el overlay vertical y 1600 × 300 para el horizontal. El fondo es transparente." },
      { q: "¿El overlay cambia cuando publico un mazo nuevo?", a: "Sí, si usas el enlace de tu cuenta: muestra siempre el último mazo que publicaste y lo vuelve a leer cada minuto." },
    ],
    body: `
## Qué obtienes

OriginsMeta tiene herramientas gratis para quien hace directos o videos de Origins TCG. Funcionan con los mazos que publicas en el sitio y no hay nada que instalar:

- un **overlay para OBS** con la lista de tu mazo sobre fondo transparente;
- un **comando !deck** para el chat de Twitch que responde con tu mazo;
- un **enlace corto** y una **imagen del mazo** para descripciones, miniaturas e historias;
- una **insignia LIVE** junto a tu nombre mientras estás en directo con Origins TCG.

## Antes de empezar

1. Entra en OriginsMeta (Discord o correo, sin contraseña) y publica un mazo desde el [deck builder](/es/deck-builder).
2. Abre [tu cuenta](/es/account#stream-tools): el panel "Herramientas para directos" tiene los enlaces del overlay y el comando del chat, ya con tu nombre de usuario.

Los enlaces de tu cuenta siguen siempre **el último mazo que publicaste**: publicas uno nuevo y el overlay y el comando pasan a ese en menos de un minuto. Para mostrar un mazo concreto, abre su página y usa el menú "Para directos": en tus mazos tiene el overlay y el comando solo para ese mazo.

## Overlay para OBS

1. Copia uno de los dos enlaces del overlay desde tu cuenta: vertical u horizontal.
2. En OBS: Fuentes → + → Navegador, y pega el enlace.
3. Pon el tamaño: **360 × 1000** para el overlay vertical, **1600 × 300** para el horizontal.

El fondo es transparente y el overlay vuelve a leer el mazo cada minuto, así que se mantiene al día sin tocar la fuente. Muestra el nombre del mazo, tu nombre, la Legendaria y las doce cartas con su coste. El idioma es el de la página desde la que lo copiaste: para cambiarlo, pon lang= al final del enlace con en, it o es.

## El comando !deck en el chat

En tu cuenta está la línea para cada bot, con tu enlace ya dentro:

- **Nightbot** y **StreamElements**: escribe la línea en el chat de Twitch como dueño del canal o moderador;
- **Fossabot**: crea un comando desde su panel y usa la línea como respuesta.

Si !deck ya existe en tu canal, escribe edit en lugar de add. Desde ese momento !deck responde en el chat con una línea: nombre del mazo, Legendaria, enlace corto y código del juego para pegar en Origins TCG. El código falta solo cuando una carta del mazo aún no tiene ID oficial.

## Enlace corto e imagen del mazo

Cada mazo tiene un enlace corto, originsmeta.com/d/ seguido de la dirección del mazo: dilo en directo o ponlo en la descripción del video, y abre el mazo en el idioma de quien mira. Tu perfil también tiene uno, originsmeta.com/@ seguido de tu nombre de usuario.

Desde el menú "Para directos" de cada mazo también puedes descargar una imagen PNG con la Legendaria, las doce cartas con su coste y el enlace corto: 16:9 (1280 × 720) para miniaturas, 9:16 (1080 × 1920) para historias y shorts.

## Insignia LIVE

Los Creator, Autores, Pro y Staff que añaden su canal de Twitch al perfil público tienen la **insignia LIVE** junto a su nombre en el sitio mientras están en directo con Origins TCG: la categoría del juego en Twitch, o un título que nombra el juego. Sus directos aparecen también en la [página de directos](/es/live) y en el [directorio de creators](/es/creators). Los roles los asigna el staff de OriginsMeta: si haces directos de Origins TCG con regularidad, escríbenos en Discord.
`,
  },
};
