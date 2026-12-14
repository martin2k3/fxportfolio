# Martín Cid — FX Artist · sistema de marca

## Idea
La marca sale del oficio: la **rampa de cuerpo negro** (blackbody) con la que se colorea el fuego en un shader de Pyro, y el **frame 1001**, en el que arranca cada plano en un pipeline de VFX. Nada de logotipos dibujados: la identidad es tipográfica.

## Promesa
«Hago que el fuego, el humo, el agua y la destrucción se comporten como en la vida real, o como pida la historia.»

## Voz
Primera persona, frases cortas, vocabulario técnico real (Pyro, Flip, RBD, POP, Vellum, comp). Sin adjetivos vacíos ni eslóganes. Se dice quién hizo qué (créditos honestos en trabajos de equipo).

## Color
| Token | Hex | Uso |
|---|---|---|
| Carbón | `#0B0A09` | Fondo. Negro cálido, como hollín |
| Hueso | `#F1EBE2` | Texto y botones principales |
| Ceniza | `#8C857C` | Texto secundario, metadatos |
| Brasa | `#FF5C26` | Acento único: foco, estados activos |
| Rampa blackbody | `#7D1A0B → #D63A16 → #FF5C26 → #FF9A3D → #FFD58A → #FFF3DC` | Solo en líneas finas: barras de progreso, subrayados, chispas |

## Tipografía
- **Archivo** (variable, ancho 62 %, peso 800–850): nombre y titulares, en mayúsculas.
- **Instrument Sans**: texto corrido.
- **JetBrains Mono**: metadatos, timecodes, botones. Todo autoalojado en `assets/fonts`.

## Firma
- Contador de frames `fr 1001` ligado al scroll en la navegación.
- Timecode a 24 fps en los reproductores (`00:00:00`).
- Grano de película muy sutil sobre todo.
- Chispas con los colores de la rampa al hacer clic.

## Reglas que no se rompen
1. Un solo acento (brasa). La rampa nunca como relleno grande.
2. El vídeo manda: ningún elemento tapa el centro de un plano.
3. Créditos honestos: en los trabajos de equipo se dice qué hizo cada uno.
4. Todo se ve también con `prefers-reduced-motion`.
