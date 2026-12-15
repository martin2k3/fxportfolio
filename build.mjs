// Genera la web en español (raíz) y en inglés (/en/) a partir de los datos de abajo.
// Uso: node build.mjs   (sin dependencias)
import { writeFileSync, mkdirSync } from 'node:fs';

const V = Date.now().toString(36);
const SITE = {
  email: 'martin.cid.chico@gmail.com',
  linkedin: 'https://www.linkedin.com/in/martin-cid-chico/',
  youtube: 'https://www.youtube.com/watch?v=erKNSIRIPvA',
  // Dominio propio (sin barra final). Vacío = se sirve en martin2k3.github.io/fxportfolio.
  // Al ponerlo, el build escribe CNAME, sitemap.xml y las URL absolutas para compartir.
  url: 'https://martincidvfx.com',
};

let L = 'es';
const t = (es, en) => (L === 'es' ? es : en);

/* ------------------------------------------------------------------ */
/* DATOS (se evalúan por idioma)                                       */
/* ------------------------------------------------------------------ */
function projects() {
  return [
    {
      slug: 'ufo', key: 'ufo', title: 'UFO', year: '2026',
      what: t('Una nave arranca una casa del desierto de Arizona', 'A spaceship rips a house out of the Arizona desert'),
      tags: 'RBD · POP · Heightfields',
      context: t('FX Masters Program · Double Jump Academy', 'FX Masters Program · Double Jump Academy'),
      role: t('Plano completo: idea, layout, FX, iluminación y comp', 'Full shot: concept, layout, FX, lighting and comp'),
      software: 'Houdini · Nuke · Maya · Substance Painter',
      disciplines: t('RBD, POP, heightfields, instancing', 'RBD, POP, heightfields, instancing'),
      lede: t('Un plano full CG con libertad creativa total: un ovni que succiona una casa en mitad de Arizona.',
        'A full CG shot with complete creative freedom: a UFO sucking a house up in the middle of Arizona.'),
      ar: '16/9', final: 'ufo-final', dur: t('8,7 s', '8.7 s'),
      body: [
        t('La idea, el layout y la iluminación son míos, igual que el terreno, construido con <strong>heightfields</strong>, la vegetación y las rocas instanciadas, y el modelado y las texturas de la nave.',
          'The concept, layout and lighting are mine, and so are the terrain, built with <strong>heightfields</strong>, the instanced vegetation and rocks, and the spaceship’s modeling and texturing.'),
        t('La casa está preparada para <strong>destrucción RBD</strong> con materiales distintos, constraints que se rompen por zonas y fuerzas que tiran de cada pieza hacia el agujero que se abre bajo la nave.',
          'The house is set up for <strong>RBD destruction</strong> with different materials, constraints that break by zones and forces pulling every piece towards the hole that opens under the ship.'),
        t('La otra mitad del plano es la «magia»: la energía que emite la nave. La monté en varias capas para poder jugar con ellas en comp: <strong>dos tornados de partículas</strong>, un <strong>rayo láser central</strong> y <strong>dos capas de ondas de choque</strong> de partículas que nacen en el suelo.',
          'The other half of the shot is the “magic”: the energy coming out of the ship. I built it in several layers so I could balance them in comp: <strong>two particle tornadoes</strong>, a <strong>central laser beam</strong> and <strong>two layers of particle shockwaves</strong> born on the ground.'),
      ],
      did: [
        [t('Destrucción', 'Destruction'), t('Fractura por materiales, constraints y fuerzas de succión en RBD.', 'Material-based fracturing, constraints and suction forces in RBD.')],
        [t('Energía', 'Energy'), t('Tornados de partículas en POP, rayo central y ondas de choque en el suelo.', 'POP particle tornadoes, central beam and ground shockwaves.')],
        [t('Entorno', 'Environment'), t('Terreno con heightfields, rocas y vegetación instanciadas.', 'Heightfield terrain with instanced rocks and vegetation.')],
        [t('Nave', 'Ship'), t('Modelado en Maya y texturas en Substance Painter.', 'Modeled in Maya and textured in Substance Painter.')],
        ['Comp', t('Integración de todas las capas e iluminación final en Nuke.', 'All layers and final lighting brought together in Nuke.')],
      ],
      breakdown: { src: 'ufo-breakdown', note: t('Breakdown del plano: pases de FX por separado, AOVs y montaje de capas.', 'Shot breakdown: separate FX passes, AOVs and layer build-up.') },
    },
    {
      slug: 'the-batman', key: 'batman', title: 'The Batman', year: '2026',
      what: t('Recreación de un plano de la película, de cero', 'A shot from the film, rebuilt from scratch'),
      tags: 'Flip · Vellum · Pyro',
      context: 'FX Masters Program · Double Jump Academy',
      role: t('Plano completo: cámara, entorno, animación, FX y comp', 'Full shot: camera, environment, animation, FX and comp'),
      software: 'Houdini · Nuke · Maya',
      disciplines: 'Flip, Vellum, Pyro, POP',
      lede: t('Batman avanza por el agua de un estadio inundado, a oscuras, con una bengala en la mano. El reto era que no se notara la diferencia con el original.',
        'Batman wades through a flooded stadium in the dark, holding a flare. The challenge was to make it hard to tell apart from the original.'),
      ar: '1920/804', final: 'batman-final', dur: t('9,2 s', '9.2 s'),
      body: [
        t('Reconstruí el plano entero intentando ser lo más fiel posible a la película: la <strong>posición de cámara</strong>, el entorno del estadio, la animación del personaje y la <strong>simulación de la capa con Vellum</strong>.',
          'I rebuilt the whole shot as close to the film as I could: the <strong>camera position</strong>, the stadium environment, the character animation and the <strong>Vellum cape simulation</strong>.'),
        t('Los FX: el agua con <strong>Flip</strong>, que tenía que reaccionar al cuerpo y a la luz roja; el fuego de la bengala con <strong>POP</strong> y su humo con <strong>Pyro</strong>; y una capa de atmósfera que da profundidad a la oscuridad.',
          'The FX: <strong>FLIP</strong> water reacting to the body and the red light, the flare’s fire with <strong>POPs</strong> and its smoke with <strong>Pyro</strong>, plus an atmosphere layer that gives the darkness some depth.'),
        t('La iluminación y el comp también son míos. Más abajo puedes comparar mi versión con el plano original.',
          'Lighting and comp are mine too. Further down you can compare my version with the original shot.'),
      ],
      did: [
        [t('Agua', 'Water'), t('Simulación Flip alrededor del personaje, con espuma y salpicaduras.', 'FLIP simulation around the character, with foam and splashes.')],
        [t('Bengala', 'Flare'), t('Llama con partículas (POP) y humo con Pyro.', 'Flame with particles (POP) and Pyro smoke.')],
        [t('Capa', 'Cape'), t('Tela simulada con Vellum sobre la animación.', 'Cloth simulated with Vellum over the animation.')],
        ['Layout', t('Cámara y entorno reconstruidos a partir de la referencia.', 'Camera and environment rebuilt from the reference.')],
        ['Comp', t('Atmósfera, iluminación roja e integración en Nuke.', 'Atmosphere, red lighting and integration in Nuke.')],
      ],
      compare: {
        a: 'batman-cmp-final', b: 'batman-cmp-ref', la: t('Mi versión', 'My version'), lb: t('Película original', 'Original film'), ar: '2048/858',
        note: t('Arrastra para comparar. El plano de referencia pertenece a «The Batman» (2022) y se muestra solo como comparación de estudio.',
          'Drag to compare. The reference shot belongs to “The Batman” (2022) and is shown only as a study comparison.'),
      },
      breakdown: { src: 'batman-breakdown', note: t('Breakdown del reel: render limpio, capas de FX y comp.', 'Reel breakdown: clean render, FX layers and comp.') },
      process: [],
    },
    {
      slug: 'snow-integration', key: 'snow', title: 'Snow Integration', year: '2026',
      what: t('Nieve y ventisca integradas en un plano real', 'Snow and blizzard added to live-action footage'),
      tags: 'POP · Pyro · Matchmove',
      context: 'FX Masters Program · Double Jump Academy',
      role: t('FX sobre plate, reconstrucción del entorno y comp', 'FX on plate, environment rebuild and comp'),
      software: 'Houdini · Nuke · Maya',
      disciplines: t('POP, Pyro, atmósferas', 'POP, Pyro, atmospherics'),
      lede: t('Un plano rodado al que le añado una ventisca: nieve que cae en tres profundidades, polvo de nieve que corre por el suelo y niebla.',
        'Live-action footage turned into a blizzard: snow falling at three depths, snow dust running along the ground, and fog.'),
      ar: '16/9', final: 'snow-final', dur: t('8,3 s', '8.3 s'),
      body: [
        t('Es una integración de FX sobre <strong>material real</strong>. Para que la nieve interactuara con lo que hay en la imagen tuve que reconstruir el entorno y la <strong>posición de cámara</strong>, y así encajar los FX con el vídeo original.',
          'This is an FX integration over <strong>live-action footage</strong>. For the snow to interact with what’s in the image I had to rebuild the environment and the <strong>camera position</strong>, so the FX would match the original plate.'),
        t('La nieve que cae está separada en <strong>tres capas con POP</strong> (primer término, término medio y fondo), y encima van varias capas de <strong>atmósfera</strong>.',
          'The falling snow is split into <strong>three POP layers</strong> (foreground, midground and background), with several <strong>atmospheric</strong> layers on top.'),
        t('Una capa de <strong>Pyro</strong> recrea el polvo de nieve que se desliza por el suelo y se levanta empujado por el viento. El comp final también es mío.',
          'A <strong>Pyro</strong> layer recreates the snow dust sliding over the ground and being lifted by the wind. The final comp is mine as well.'),
      ],
      did: [
        [t('Nieve', 'Snow'), t('Tres capas de partículas POP: FG, MG y BG.', 'Three POP particle layers: FG, MG and BG.')],
        [t('Polvo', 'Dust'), t('Pyro para la nieve que corre por el suelo y se levanta con el viento.', 'Pyro for the snow running along the ground and lifted by the wind.')],
        [t('Atmósfera', 'Atmos'), t('Varias capas de niebla para dar profundidad.', 'Several fog layers for depth.')],
        ['Matchmove', t('Entorno y cámara reconstruidos para que los FX encajen con el plate.', 'Environment and camera rebuilt so the FX sit in the plate.')],
        ['Comp', t('Integración final en Nuke.', 'Final integration in Nuke.')],
      ],
      breakdown: { src: 'snow-breakdown', note: t('Breakdown del reel: capas de nieve, atmósfera y polvo por separado.', 'Reel breakdown: snow, atmosphere and dust layers on their own.') },
      process: [],
    },
    {
      slug: 'fire-rain', key: 'firerain', title: 'Fire Rain', year: '2026',
      what: t('Una casa ardiendo bajo la lluvia, de noche', 'A house burning in the rain, at night'),
      tags: t('Pyro · Iluminación', 'Pyro · Lighting'),
      context: t('FX Masters Program · Double Jump Academy · trabajo en pareja', 'FX Masters Program · Double Jump Academy · pair project'),
      role: t('Todas las simulaciones Pyro, iluminación e instancing', 'All Pyro simulations, lighting and instancing'),
      software: 'Houdini · Maya',
      disciplines: t('Pyro, chispas, iluminación', 'Pyro, sparks, lighting'),
      lede: t('Un plano full CG de una casa en llamas en plena noche de lluvia.', 'A full CG shot of a house on fire on a rainy night.'),
      ar: '16/9', final: 'firerain-final', dur: t('4,1 s', '4.1 s'),
      body: [
        t('Hice <strong>todas las simulaciones Pyro</strong>: el fuego, el humo que suelta, las chispas y el humo denso que sale por la ventana. También la <strong>iluminación</strong> del plano y los árboles instanciados.',
          'I created <strong>all the Pyro simulations</strong>: the fire, the smoke it gives off, the sparks and the dense smoke billowing out of the window. Also the shot’s <strong>lighting</strong> and the instanced trees.'),
        t('Fue un trabajo en equipo: mi compañero <strong>Mitch Gibbs</strong> hizo la lluvia y el terreno (carretera, barro y césped). El layout y los assets, como la casa y el coche, los decidimos entre los dos.',
          'It was a team project: my teammate <strong>Mitch Gibbs</strong> handled the rain and the terrain (road, mud and grass). We decided the layout and assets, like the house and the car, together.'),
      ],
      did: [
        [t('Fuego', 'Fire'), t('Simulaciones Pyro de las llamas en varias partes de la casa.', 'Pyro simulations for the flames across the house.')],
        [t('Humo', 'Smoke'), t('Columna de humo y humo denso saliendo de la ventana.', 'Smoke column and dense smoke pouring out of the window.')],
        [t('Chispas', 'Sparks'), t('Partículas incandescentes que suben con el calor.', 'Glowing particles rising with the heat.')],
        [t('Luz', 'Light'), t('El fuego como fuente de luz principal del plano.', 'The fire as the shot’s main light source.')],
      ],
      breakdown: { src: 'firerain-breakdown', note: t('Breakdown del reel: fuego, humo y chispas por separado.', 'Reel breakdown: fire, smoke and embers on their own.') },
      process: [],
    },
    {
      slug: 'brain-rot', key: 'brainrot', title: 'Brain Rot', year: '2025',
      what: t('Corto experimental con animación procedural en Houdini', 'Experimental short with procedural animation in Houdini'),
      tags: t('Vellum · VEX · Animación procedural', 'Vellum · VEX · Procedural animation'),
      context: t('Corto de animación experimental · proyecto individual', 'Experimental animated short · solo project'),
      role: t('Todo el corto: personaje, sistema de animación, simulación, render, motion graphics, edición y sonido', 'The whole film: character, animation system, simulation, rendering, motion graphics, editing and sound'),
      software: 'Houdini · ZBrush · Maya · Arnold · Substance Painter · After Effects · Premiere',
      disciplines: t('Vellum, VEX, animación procedural', 'Vellum, VEX, procedural animation'),
      lede: t('Un cerebro con ojos llega a casa, se sienta frente a la tele y sube la dopamina con el mando hasta que se derrite. No hay ni un fotograma animado a mano: todo el movimiento sale de un sistema procedural en Houdini.',
        'A brain with eyes comes home, sits down in front of the TV and turns the dopamine up with the remote until it melts. Not a single frame is hand-animated: all the motion comes from a procedural system in Houdini.'),
      ar: '1920/804', final: 'brainrot-final', mode: 'preview', dur: '1:34',
      finalLabel: t('Corto completo con sonido', 'Full film with sound'),
      body: [
        t('Lo hice para experimentar con <strong>Vellum</strong>, el sistema de cuerpos blandos de Houdini. Por eso el protagonista es un cerebro de gelatina.',
          'I made it to experiment with <strong>Vellum</strong>, Houdini’s softbody system. That’s why the main character is a jelly brain.'),
        t('Nada está animado a mano: las patas salen de un <strong>sistema procedural</strong> y el cerebro va pegado encima, simulado como cuerpo blando.',
          'Nothing is hand-animated: the legs come from a <strong>procedural system</strong> and the brain rides on top, simulated as a softbody.'),
        t('Para que se derritiera al final modifiqué el solver de Vellum y así poder <strong>animar su rigidez con keyframes</strong>.',
          'To make it melt at the end I modified the Vellum solver so I could <strong>keyframe its stiffness</strong>.'),
      ],
      gallery: {
        title: t('Del modelo al sistema de patas', 'From model to leg system'),
        note: t('En lugar de un rig, adapté un setup procedural de CGWiki: dibujo un path y el sistema genera las patas. Para otra versión basta con cambiar el path.', 'Instead of a rig, I adapted a CGWiki procedural setup: I draw a path and the system builds the legs. A new version is just a new path.'),
        model: ['brainrot-model', t('El cerebro esculpido en ZBrush y texturizado en Substance Painter.', 'The brain, sculpted in ZBrush and textured in Substance Painter.')],
        steps: [
          ['brainrot-legs-1', t('El escenario importado de Maya.', 'The set, brought in from Maya.')],
          ['brainrot-legs-2', t('El path por donde camina.', 'The path it walks along.')],
          ['brainrot-legs-3', t('Las patas que genera el sistema.', 'The legs the system generates.')],
          ['brainrot-legs-4', t('El path se extiende a todas las patas: uno por pata.', 'The path is extended to every leg: one per leg.')],
          ['brainrot-legs-5', t('Proyectados sobre el suelo, se adaptan a los escalones y a cualquier irregularidad.', 'Projected onto the floor, they follow the steps and any bumps.')],
          ['brainrot-legs-6', t('La geometría final de los tentáculos.', 'The final tentacle geometry.')],
        ],
      },
      did: [
        [t('Personaje', 'Character'), t('Escultura en ZBrush, retopología en Maya, texturas en Substance.', 'ZBrush sculpt, Maya retopology, Substance textures.')],
        [t('Escenario', 'Set'), t('Interior de una cabeza con tele de carne, en Maya y Substance.', 'Inside of a head with a flesh TV, in Maya and Substance.')],
        [t('Patas', 'Legs'), t('Setup procedural de CGWiki adaptado, con VEX y Vellum.', 'Adapted CGWiki procedural setup, with VEX and Vellum.')],
        [t('Cuerpo', 'Body'), t('Vellum softbody pegado a las patas con una attach constraint.', 'Vellum softbody glued to the legs with an attach constraint.')],
        [t('Membrana', 'Membrane'), t('Tela de Vellum que se rompe cuando el cerebro la empuja.', 'Vellum cloth that tears when the brain pushes through.')],
        [t('Derretirse', 'Melt'), t('Constraints dinámicas: stiffness animada con keyframes.', 'Dynamic constraints: keyframed stiffness.')],
        [t('Render', 'Render'), t('Maya con Arnold, iluminado por la propia tele.', 'Maya with Arnold, lit by the TV itself.')],
        [t('Tele', 'TV'), t('Menús en Photoshop; ASCII y CRT propios en After Effects.', 'Menus in Photoshop; my own ASCII and CRT in After Effects.')],
        [t('Montaje', 'Edit'), t('Edición y sonido en Premiere.', 'Editing and sound in Premiere.')],
      ],
      process: [
        [t('El sistema de patas', 'The leg system'), t('En Houdini: el path, los puntos que lo recorren y las patas simuladas con Vellum.', 'In Houdini: the path, the points walking it and the Vellum-simulated legs.'), 'brainrot-legs'],
        [t('Caminando', 'Walking'), t('Flipbook del personaje recorriendo el túnel y entrando en la habitación.', 'Flipbook of the character walking down the tunnel and into the room.'), 'brainrot-walk'],
        [t('Derretirse', 'Melting'), t('Vellum fija las propiedades del primer frame. Modifiqué el solver para animar la stiffness y que el cerebro se desinfle.', 'Vellum locks the properties on the first frame. I modified the solver to animate the stiffness so the brain deflates.'), 'brainrot-melt'],
      ],
      tv: {
        title: t('Lo que sale en la tele', 'What’s on the TV'),
        note: t('La tele es la mente del personaje: lo que ve son los estímulos que le llegan. Todo lo hice en After Effects, con un efecto CRT propio.', 'The TV is the character’s mind: what it watches are the stimuli it receives. I made it all in After Effects, with my own CRT effect.'),
        groups: [
          { h: t('El look retro en ASCII', 'The retro ASCII look'), items: [
            ['brainrot-asciibrain', t('El cerebro en ASCII', 'The ASCII brain'), t('Mi efecto de After Effects cambia cada píxel por un carácter según su brillo (@ en lo claro, 0 en lo oscuro) y le devuelve el color. Así gira el cerebro que abre el menú.', 'My After Effects effect swaps every pixel for a character based on its brightness (@ for bright, 0 for dark) and puts the colour back. That’s the spinning brain that opens the menu.'), '1100/858', 'side'],
            ['brainrot-boot', t('Encendido', 'Boot screen'), t('Lo primero al encender la tele.', 'The first thing when the TV turns on.'), '2048/858'],
            ['brainrot-menu', t('Menú retro', 'Retro menu'), t('Diseñado en Photoshop y animado en After Effects.', 'Designed in Photoshop and animated in After Effects.'), '2048/858'],
            ['brainrot-scan', t('Del escáner al ASCII', 'From scan to ASCII'), t('Cortes reales de una cabeza del Visible Human Project. De izquierda a derecha: el original, sin fondo y con mi efecto ASCII.', 'Real slices of a head from the Visible Human Project. Left to right: the original, without background, and with my ASCII effect.'), '2048/858', 'wide'],
          ] },
          { h: t('El cerebro dentro de la tele', 'The brain inside the TV'),
            note: t('Metí al cerebro en un vídeo de Bob Ross y en un clip de Padre de Familia, que luego forman parte de lo que ve en la tele. Partí de una imagen hecha con IA, retocada en Photoshop e integrada y animada en After Effects.', 'I put the brain inside a Bob Ross video and a Family Guy clip, which then become part of what it watches on TV. I started from an AI-made image, fixed in Photoshop and integrated and animated in After Effects.'),
            items: [
            ['brainrot-bobross', '', '', '16/9'],
            ['brainrot-familyguy', '', '', '16/9'],
          ] },
          { h: t('Los estímulos', 'The stimuli'), items: [
            ['brainrot-dopamine', t('Estimulación rápida de dopamina', 'Fast dopamine stimulation'), t('TikTok, videojuegos y series, y la barra de dopamina que sube con el mando.', 'TikTok, games and shows, and the dopamine bar it turns up with the remote.'), '2048/858'],
            ['brainrot-dopamine-film', t('Así se ve en el corto', 'How it looks in the film'), t('Al máximo, la pantalla se superpone al cerebro antes de que se derrita.', 'At the max, the screen overlays the brain right before it melts.'), '2048/858'],
          ] },
        ],
      },
    },
  ];
}

const ramenCard = () => ({
  slug: 'ramen-for-two', key: 'ramen', title: 'Ramen for Two', year: '2025',
  what: t('Corto de animación candidato a los Goya. Lead FX Artist', 'Goya-candidate animated short. Lead FX Artist'),
  tags: t('Pyro estilizado · Flip · Vellum', 'Stylized Pyro · Flip · Vellum'),
});
const zorboCard = () => ({
  slug: 'zorbos-repairs', key: 'zorbo', title: 'Zorbo’s Repairs', year: '2026',
  what: t('Juego indie cooperativo, en desarrollo', 'Indie co-op game, in development'),
  tags: 'Game design · Godot · Maya',
});
const nodalCard = () => ({
  slug: 'nodal', key: 'nodal', title: 'NODAL', year: '2026',
  what: t('Director creativo de una agencia de webs', 'Creative director at a web agency'),
  tags: t('Diseño web · Dirección de arte · Motion', 'Web design · Art direction · Motion'),
});
const unrealCard = () => ({
  slug: 'unreal', key: 'unreal', title: 'Unreal Engine', year: '',
  what: t('Cinemática y planos del espacio', 'Cinematic and space shots'),
  tags: 'Unreal · MetaHuman · Megascans',
});
const order = () => { const p = projects(); return [p[0], p[1], p[2], p[3], ramenCard(), p[4], zorboCard(), nodalCard(), unrealCard()]; };

/* ------------------------------------------------------------------ */
/* RUTAS                                                               */
/* ------------------------------------------------------------------ */
// asset root (carpetas media/img/assets están en la raíz)
const A = depth => '../'.repeat(depth);
// raíz de la versión del idioma actual
const R = depth => (L === 'es' ? A(depth) : A(depth) + 'en/');
// enlace a la misma página en el otro idioma
const alt = (depth, page) => (L === 'es' ? A(depth) + 'en/' + page : A(depth) + page);

/* ------------------------------------------------------------------ */
/* PIEZAS COMUNES                                                      */
/* ------------------------------------------------------------------ */
const ICO = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>',
  in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.61 0-1.85 1.25-1.85 2.55v4.91h-4z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2z"/></svg>',
};
const arrow = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

const socials = (cls = '') => `<div class="socials ${cls}">
    <a class="soc" href="${SITE.linkedin}" target="_blank" rel="noopener" aria-label="${t('LinkedIn de Martín Cid', 'Martín Cid on LinkedIn')}" data-tip="LinkedIn">${ICO.in}</a>
    <a class="soc" href="mailto:${SITE.email}" aria-label="${t('Escribir un email a Martín Cid', 'Email Martín Cid')}" data-tip="Email">${ICO.mail}</a>
    <a class="soc" href="${SITE.youtube}" target="_blank" rel="noopener" aria-label="${t('Reel en YouTube', 'Reel on YouTube')}" data-tip="YouTube">${ICO.yt}</a>
  </div>`;

function head({ title, desc, depth, page, og }) {
  const a = A(depth);
  const esHref = L === 'es' ? page : a + page;
  const enHref = L === 'es' ? 'en/' + page : page;
  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#0b0a09">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t('es_ES', 'en_GB')}">
<meta property="og:image" content="${SITE.url ? SITE.url + '/' : a}img/${og || 'hero'}.jpg">${SITE.url ? `
<meta property="og:url" content="${SITE.url}/${L === 'es' ? '' : 'en/'}${page === 'index.html' ? '' : page}">
<link rel="canonical" href="${SITE.url}/${L === 'es' ? '' : 'en/'}${page === 'index.html' ? '' : page}">` : ''}
<link rel="alternate" hreflang="es" href="${L === 'es' ? A(depth) + page : A(depth) + page}">
<link rel="alternate" hreflang="en" href="${L === 'es' ? A(depth) + 'en/' + page : A(depth) + 'en/' + page}">
<link rel="icon" href="${a}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${a}assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${a}assets/css/main.css?v=${V}">
</head>`;
}

function nav(depth, current, page) {
  const r = R(depth);
  const home = page === 'index.html' ? '' : r + 'index.html';
  const l = (href, txt, key) => `<a href="${href}" data-decrypt${current === key ? ' aria-current="page"' : ''}>${txt}</a>`;
  const other = alt(depth, page);
  const lang = `<div class="lang" role="group" aria-label="${t('Idioma', 'Language')}">
      <a href="${L === 'es' ? '#' : other}" ${L === 'es' ? 'aria-current="true"' : 'hreflang="es" lang="es"'} data-lang>ES</a>
      <a href="${L === 'en' ? '#' : other}" ${L === 'en' ? 'aria-current="true"' : 'hreflang="en" lang="en"'} data-lang>EN</a>
    </div>`;
  return `<a class="skip" href="#main">${t('Saltar al contenido', 'Skip to content')}</a>
<div class="grain" aria-hidden="true"></div>
<header class="nav">
  <a class="brand" href="${r}index.html" aria-label="${t('Martín Cid, inicio', 'Martín Cid, home')}">
    <span class="brand-word">Martín Cid</span><span class="brand-tag">FX</span>
  </a>
  <nav class="nav-links" aria-label="${t('Principal', 'Main')}">
    ${l(home + '#proyectos', t('Proyectos', 'Projects'), 'work')}
    ${l(r + 'sobre-mi.html', t('Sobre mí', 'About'), 'about')}
    ${l(r + 'contacto.html', t('Contacto', 'Contact'), 'contact')}
  </nav>
  <div class="nav-right">${socials('in-nav')}${lang}<a class="nav-cta" href="${home}#reel"><span class="dot"></span>${t('Ver reel', 'Watch reel')}</a></div>
  <div class="nav-mobile-right">${lang}<button class="menu-btn" aria-label="${t('Abrir menú', 'Open menu')}" aria-expanded="false" aria-controls="mobile-menu"><span></span></button></div>
</header>
<div class="mobile-menu" id="mobile-menu">
  <nav aria-label="${t('Móvil', 'Mobile')}">
    <a href="${home}#reel">Reel</a>
    <a href="${home}#proyectos">${t('Proyectos', 'Projects')}</a>
    <a href="${r}sobre-mi.html">${t('Sobre mí', 'About')}</a>
    <a href="${r}contacto.html">${t('Contacto', 'Contact')}</a>
  </nav>
  <div>${socials('big')}<p class="mono ash" style="margin-top:16px">${SITE.email}</p></div>
</div>`;
}

function contact(depth) {
  const a = A(depth);
  return `<section class="contact contact-page" id="contacto" aria-labelledby="contact-title">
  <div class="contact-bg" aria-hidden="true">
    <video src="${a}media/liquid.mp4" poster="${a}img/liquid.jpg" autoplay muted loop playsinline preload="none"></video>
  </div>
  <div class="wrap">
    <h1 id="contact-title" class="rv">${t('Contacto', 'Contact')}</h1>
    <p class="lead rv rv-d1">${t('Busco mi primer puesto como FX Artist, pero me apunto a cualquier proyecto audiovisual: efectos, comp, modelado, edición o sonido. Escríbeme.',
      'I’m looking for my first FX Artist role, but I’m up for any audiovisual project: effects, comp, modeling, editing or sound. Get in touch.')}</p>
    <div class="rv rv-d2 mail-row">
      <a class="mail" href="mailto:${SITE.email}" data-copy="${SITE.email}" data-cursor="${t('Copiar', 'Copy')}">${SITE.email}</a>
      <span class="copy-state" aria-live="polite">${t('Clic para copiar', 'Click to copy')}</span>
    </div>
    <div class="contact-links rv rv-d3">
      <span class="magnet"><a class="btn btn-solid" href="mailto:${SITE.email}"><span class="bi">${ICO.mail}</span>${t('Escribir un email', 'Send an email')} <span class="arrow">${arrow}</span></a></span>
      <a class="btn" href="${SITE.linkedin}" target="_blank" rel="noopener"><span class="bi">${ICO.in}</span>LinkedIn</a>
      <a class="btn" href="${SITE.youtube}" target="_blank" rel="noopener"><span class="bi">${ICO.yt}</span>${t('Reel en YouTube', 'Reel on YouTube')}</a>
      <a class="btn" href="${a}docs/MartinCid_CV_${t('ES', 'EN')}.pdf" download>${t('Descargar CV', 'Download CV')}</a>
    </div>
  </div>
</section>`;
}

function contactBanner(d) {
  const a = A(d);
  return `<section class="contact-banner" aria-labelledby="cb-title">
  <div class="contact-bg" aria-hidden="true"><video src="${a}media/liquid.mp4" poster="${a}img/liquid.jpg" autoplay muted loop playsinline preload="none"></video></div>
  <div class="wrap">
    <a class="cb-link" href="${R(d)}contacto.html"><h2 id="cb-title">${t('Contacto', 'Contact')}</h2></a>
    <div class="cb-row">
      <a class="mail" href="mailto:${SITE.email}">${SITE.email}</a>
      ${socials('big')}
    </div>
  </div>
</section>`;
}

function footer(depth) {
  return `<footer class="site-footer"><div class="wrap footer mono">
  <span>© <span data-year>2026</span> Martín Cid</span>
  <span>Barcelona</span>
  <a href="mailto:${SITE.email}">${SITE.email}</a>
  <a href="${R(depth)}legal.html">${t('Aviso legal y privacidad', 'Legal & privacy')}</a>
</div></footer>`;
}

const shotModal = () => `<div class="modal" id="shot-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="${t('Plano', 'Shot')}">
  <div class="modal-bg" data-close></div>
  <div class="modal-box">
    <button class="modal-close" data-close>${t('Cerrar', 'Close')} <i>✕</i></button>
    <video class="shot-video" controls playsinline loop preload="none"></video>
    <div class="shot-info"><p class="shot-title"></p><p class="shot-desc"><span class="d"></span></p></div>
  </div>
</div>`;

const reelModal = depth => `<div class="modal" id="reel-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Reel 2026">
  <div class="modal-bg" data-close></div>
  <div class="modal-box">
    <button class="modal-close" data-close>${t('Cerrar', 'Close')} <i>✕</i></button>
    <div class="player contain" data-player data-mode="click" data-src="${A(depth)}media/reel.mp4" data-poster="${A(depth)}img/reel.jpg" data-label="${t('Reproducir', 'Play')}"></div>
  </div>
</div>`;

const scripts = depth => `<script src="${A(depth)}assets/js/main.js?v=${V}" defer></script>
</body>
</html>`;

/* ------------------------------------------------------------------ */
/* INDEX                                                               */
/* ------------------------------------------------------------------ */
function workRow(p, i, depth) {
  return `<li class="work-row rv" data-key="${p.key}">
    <a href="${R(depth)}proyectos/${p.slug}.html" data-cursor="${t('Ver', 'View')}">
      <span class="work-thumb"><img src="${A(depth)}img/${p.key}.jpg" alt="" loading="lazy"></span>
      <h3>${p.title}</h3>
      <span class="what">${p.what}</span>
      <span class="tags">${p.tags}</span>
      <span class="go" aria-hidden="true">${arrow}</span>
    </a>
  </li>`;
}

const laurels = (a, cols) => `<div class="laurels${cols ? ' five' : ''}">
      <div class="laurel goya rv"><img src="${a}img/laurels/${t('goya', 'goya-en')}.webp" alt="${t('Premios Goya: candidata a mejor cortometraje de animación', 'Goya Awards: Best Animated Short Film candidate')}" loading="lazy"></div>
      <div class="laurel rv"><img src="${a}img/laurels/mundos.webp" alt="${t('Ganador: mejor cortometraje de animación nacional, Mundos Digitales', 'Winner: Best National Animation Short, Mundos Digitales')}" loading="lazy"></div>
      <div class="laurel rv rv-d1"><img src="${a}img/laurels/barciff.webp" alt="${t('Ganador: BARCIFF, Barcelona Indie Filmmakers Fest 2026', 'Winner: BARCIFF, Barcelona Indie Filmmakers Fest 2026')}" loading="lazy"></div>
      <div class="laurel rv rv-d2"><img src="${a}img/laurels/kursaal.webp" alt="${t('Accésit Culinary Award, Kursaal-Art Film Festival San Sebastián 2026', 'Accésit Culinary Award, Kursaal-Art Film Festival San Sebastián 2026')}" loading="lazy"></div>
      <div class="laurel rv rv-d3"><img src="${a}img/laurels/forque.webp" alt="${t('32 Premios Forqué: candidato a mejor cortometraje', '32nd Forqué Awards: Best Short Film candidate')}" loading="lazy"></div>
    </div>`;

function index() {
  const d = 0, a = A(d), r = R(d);
  if (L === 'en') return indexAt(1);
  return indexAt(0);
}
function indexAt(d) {
  const a = A(d), r = R(d);
  const ALL = order();
  return `${head({ depth: d, page: 'index.html', title: t('Martín Cid · FX Artist', 'Martín Cid · FX Artist'),
    desc: t('Portfolio de Martín Cid, FX artist en Houdini: fuego, humo, agua y destrucción. Reel 2026, planos del máster de FX de Double Jump Academy y Lead FX Artist de «Ramen for Two».',
      'Portfolio of Martín Cid, Houdini FX artist: fire, smoke, water and destruction. 2026 reel, shots from the Double Jump Academy FX Masters and Lead FX Artist on “Ramen for Two”.') })}
<body>
${nav(d, '', 'index.html')}
<main id="main">

<section class="hero" aria-label="${t('Presentación', 'Intro')}">
  <div class="hero-media" aria-hidden="true">
    <video poster="${a}img/hero.jpg" autoplay muted loop playsinline><source src="${a}media/hero-loop-sm.mp4" type="video/mp4" media="(max-width: 800px)"><source src="${a}media/hero-loop.mp4" type="video/mp4"></video>
  </div>
  <div class="hero-inner">
    <div class="hero-meta">
      <p class="hero-role">${t('<strong>FX Artist</strong> y editor de vídeo. Fuego, humo, agua y destrucción hechos en Houdini.',
        '<strong>FX Artist</strong> and video editor. Fire, smoke, water and destruction made in Houdini.')}</p>
      <div class="hero-actions">
        <span class="magnet"><button class="btn btn-solid" data-open-reel>${t('Ver reel con sonido', 'Watch reel with sound')} <span class="arrow">${arrow}</span></button></span>
        <a class="btn" href="#proyectos">${t('Proyectos', 'Projects')}</a>
        ${socials('in-hero')}
      </div>
    </div>
    <h1 class="hero-name" data-split>Martín Cid</h1>
    <div class="hero-bottom mono">
      <span class="hide-sm">Houdini · Nuke · Maya · Premiere</span>
    </div>
  </div>
</section>

<section class="reel-section" id="reel" aria-labelledby="reel-title">
  <div class="wrap reel-head">
    <h2 class="h-section rv" id="reel-title">Reel 2026</h2>
  </div>
  <div class="reel-stage">
    <div class="player" data-player data-mode="preview" data-src="${a}media/reel.mp4" data-poster="${a}img/reel.jpg" data-label="${t('Ver con sonido', 'Play with sound')}" style="aspect-ratio:16/9"></div>
  </div>
</section>

<section class="statement" aria-label="${t('Presentación', 'Statement')}">
  <div class="wrap statement-grid">
    <aside class="rv">
      <p class="mono ash">${t('Formación', 'Education')}</p>
      <p>${t('Grado en Animación y VFX en La Salle y máster de FX en Double Jump Academy.', 'Degree in Animation and VFX at La Salle, FX Masters at Double Jump Academy.')}</p>
    </aside>
    <p class="big" data-words>${t('Hago que el fuego, el humo, el agua y la destrucción se comporten como en la vida real, o como pida la historia. Simulo en Houdini, ilumino y llevo cada plano hasta el composite final en Nuke.',
      'I make fire, smoke, water and destruction behave the way they do in real life, or the way the story needs them to. I simulate in Houdini, do my own lighting, and take every shot through to the final composite in Nuke.')}</p>
  </div>
</section>

<section class="work" id="proyectos" aria-labelledby="work-title">
  <div class="wrap">
    <div class="work-head">
      <h2 class="h-section rv" id="work-title">${t('Proyectos', 'Projects')}</h2>
    </div>
    ${[
      [t('Planos de FX', 'FX shots'), t('Máster de FX · Double Jump Academy', 'FX Masters · Double Jump Academy'), ALL.slice(0, 4)],
      [t('Cortometraje de animación', 'Animated short film'), t('Lead FX Artist · Candidato a los Goya', 'Lead FX Artist · Goya Awards candidate'), ALL.slice(4, 5)],
      [t('Animación experimental', 'Experimental animation'), t('Proyecto personal · Houdini procedural', 'Personal project · Procedural Houdini'), ALL.slice(5, 6)],
      [t('Videojuego', 'Video game'), t('Proyecto personal · en desarrollo', 'Personal project · in development'), ALL.slice(6, 7)],
      [t('Diseño web', 'Web design'), t('Director creativo · NODAL', 'Creative director · NODAL'), ALL.slice(7, 8)],
      ['Unreal Engine', t('Proyectos de la carrera · La Salle', 'University projects · La Salle'), ALL.slice(8)],
    ].map(([h, sub, list], gi) => `<div class="work-group">
      <div class="work-group-head rv"><h3>${h}</h3><span class="sub">${sub}</span></div>
      <ul class="work-list">
        ${list.map((p, i) => workRow(p, i, d)).join('\n        ')}
      </ul>
    </div>`).join('\n    ')}
  </div>
  <div class="hover-preview" aria-hidden="true">
    ${ALL.map(p => `<video data-key="${p.key}" src="${a}media/${p.key}-preview.mp4" muted loop playsinline preload="none"></video>`).join('')}
  </div>
</section>

</main>
${footer(d)}
${reelModal(d)}
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
/* PANTALLAS DEL MENÚ: Trabajo, Sobre mí, Contacto                      */
/* ------------------------------------------------------------------ */
function screenPage(d, key) {
  const a = A(d), r = R(d);
  const ALL = order();
  const meta = {
    about: ['sobre-mi.html', t('Sobre mí · Martín Cid', 'About · Martín Cid'), t('Martín Cid, FX artist en Houdini de Barcelona: formación, experiencia y lo que hago.', 'Martín Cid, Houdini FX artist from Barcelona: education, experience and what I do.')],
    contact: ['contacto.html', t('Contacto · Martín Cid', 'Contact · Martín Cid'), t('Contacta con Martín Cid, FX artist en Houdini.', 'Get in touch with Martín Cid, Houdini FX artist.')],
  }[key];
  const content = {
    about: `<section class="about" id="sobre-mi" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div>
      <h1 class="h-section rv" id="about-title">${t('Sobre mí', 'About')}</h1>
      <div class="portrait rv rv-d1"><img src="${a}img/martin-cid.webp" alt="${t('Retrato de Martín Cid', 'Portrait of Martín Cid')}" width="800" height="800" loading="lazy"></div>
    </div>
    <div class="about-text">
      <p class="rv">${t('Soy <strong>Martín Cid</strong>, de Barcelona. Estudié <strong>Animación y VFX en La Salle</strong> y después hice el <strong>máster de FX de Double Jump Academy</strong>, con Brice Lehmann como mentor. Ahí hice cuatro de los planos de esta web.',
        'I’m <strong>Martín Cid</strong>, from Barcelona. I studied <strong>Animation and VFX at La Salle</strong> and then did the <strong>Double Jump Academy FX Masters</strong>, mentored by Brice Lehmann. Four of the shots on this site come from there.')}</p>
      <p class="rv">${t('En el último año de carrera fui <strong>Lead FX Artist de «Ramen for Two»</strong>, un corto candidato a los <strong>Premios Goya</strong> que ha pasado por más de treinta festivales. Fue mi primera vez trabajando como en un estudio: un equipo grande, revisiones y un pipeline que tenía que funcionar para todos.',
        'In my final year I was <strong>Lead FX Artist on “Ramen for Two”</strong>, a <strong>Goya Awards</strong> candidate that has screened at more than thirty festivals. It was my first time working the way a studio does: a big team, reviews and a pipeline that had to work for everyone.')}</p>
      <p class="rv">${t('También edito vídeo. Trabajé como becario de diseño 3D en <strong>Tangity (NTT DATA)</strong>, montando vídeos y escenas 3D para clientes. Por eso cuido el ritmo y el sonido de cada plano, no solo la simulación.',
        'I also edit video. I interned as a 3D designer at <strong>Tangity (NTT DATA)</strong>, cutting videos and building 3D scenes for clients. That’s why I care about the timing and sound of every shot, not just the simulation.')}</p>
      <ul class="timeline">
        <li class="rv"><span class="when">2025 – 2026</span><div><b>${t('Máster en FX', 'FX Masters')}</b><span>Double Jump Academy · ${t('completado', 'completed')}</span></div></li>
        <li class="rv"><span class="when">2025</span><div><b>${t('Becario de Diseño 3D', '3D Design Intern')}</b><span>Tangity · NTT DATA · ${t('vídeo, escenas 3D y edición de imagen', 'video, 3D scenes and image editing')}</span></div></li>
        <li class="rv"><span class="when">2024 – 2025</span><div><b>Lead FX Artist · «Ramen for Two»</b><span>La Salle URL · Brooder Lab</span></div></li>
        <li class="rv"><span class="when">2021 – 2025</span><div><b>${t('Grado en Animación y VFX', 'BA in Animation and VFX')}</b><span>La Salle · Universitat Ramon Llull</span></div></li>
      </ul>
      <div class="langs mono ash rv"><span>${t('Español · nativo', 'Spanish · native')}</span><span>${t('Catalán · nativo', 'Catalan · native')}</span><span>${t('Inglés · C1', 'English · C1')}</span></div>
    </div>
  </div>
</section>

<section class="skills" aria-labelledby="skills-title">
  <div class="wrap">
    <div class="work-head">
      <h2 class="h-section rv" id="skills-title">${t('Lo que hago', 'What I do')}</h2>
      <p class="rv rv-d1">${t('Mi especialidad son las simulaciones en Houdini. También cierro mis planos en comp, modelo, texturizo y edito.', 'My specialty is simulation in Houdini. I also finish my shots in comp, model, texture and edit.')}</p>
    </div>
    <div class="skills-grid">
      ${[
        ['pyrosolver', 'Pyro', t('Simulación', 'Simulation'), t('Fuego, humo y explosiones, del incendio realista al fuego estilizado.', 'Fire, smoke and explosions, from a realistic blaze to stylized flames.'), [['Fire Rain', 'fire-rain'], ['Ramen for Two', 'ramen-for-two'], ['The Batman', 'the-batman']]],
        ['flipsolver', 'Flip', t('Simulación', 'Simulation'), t('Líquidos: agua que reacciona a un personaje, espuma, caldo hirviendo.', 'Liquids: water reacting to a character, foam, boiling broth.'), [['The Batman', 'the-batman'], ['Ramen for Two', 'ramen-for-two']]],
        ['rbdsolver', 'RBD', t('Simulación', 'Simulation'), t('Destrucción por materiales, con constraints para dirigir cada rotura.', 'Material-based destruction, with constraints to direct every break.'), [['UFO', 'ufo']]],
        ['popsolver', 'POP', t('Simulación', 'Simulation'), t('Partículas: nieve, chispas, burbujas, tornados y ondas de choque.', 'Particles: snow, sparks, bubbles, tornadoes and shockwaves.'), [['Snow Integration', 'snow-integration'], ['UFO', 'ufo']]],
        ['vellumsolver', 'Vellum', t('Simulación', 'Simulation'), t('Tela y cuerpos blandos: una capa, fideos o un cerebro de gelatina.', 'Cloth and softbodies: a cape, noodles or a jelly brain.'), [['The Batman', 'the-batman'], ['Ramen for Two', 'ramen-for-two'], ['Brain Rot', 'brain-rot']]],
        ['nuke', 'Comp', 'Nuke', t('Integro y cierro mis planos sobre la imagen real.', 'I integrate and finish my shots over the live plate.'), [['Snow Integration', 'snow-integration'], ['The Batman', 'the-batman']]],
        ['substance', t('Modelado y texturas', 'Modeling & texturing'), 'Maya · ZBrush · Substance', t('Personajes y escenarios, esculpidos, modelados y texturizados.', 'Characters and sets, sculpted, modeled and textured.'), [['Ramen for Two', 'ramen-for-two'], ['Brain Rot', 'brain-rot']]],
        ['premiere', t('Edición y sonido', 'Editing & sound'), 'Premiere · After Effects', t('Montaje, diseño de sonido y motion graphics.', 'Editing, sound design and motion graphics.'), [['Reel 2026', 'index.html#reel'], ['Brain Rot', 'brain-rot']]],
      ].map(([ic, h, k, tx, w], i) => `<article class="spot rv${i % 4 ? ' rv-d' + Math.min(i % 4, 3) : ''}">
        <img class="spot-ic" src="${a}img/icons/${ic}.png" alt="" width="48" height="48" loading="lazy">
        <div><span class="k">${k}</span><h3>${h}</h3><p>${tx}</p></div>
        <div class="where">${w.map(([n, s]) => `<a href="${s.includes('#') ? r + s : r + 'proyectos/' + s + '.html'}">${n}</a>`).join('')}</div>
      </article>`).join('\n      ')}
    </div>
    <div class="tools rv">
      ${['Houdini', 'VEX', 'Karma', 'Solaris', 'Nuke', 'Maya', 'Arnold', 'Blender', 'Unreal Engine', 'Substance Painter', 'Marvelous Designer', 'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop'].map(x => `<span class="tool">${x}</span>`).join('')}
    </div>
  </div>
</section>

`,
    contact: contact(d),
  }[key];
  return `${head({ depth: d, page: meta[0], title: meta[1], desc: meta[2] })}
<body class="screen screen-${key}">
${nav(d, key, meta[0])}
<main id="main">
${content}
</main>
${key === 'contact' ? '' : footer(d)}
${reelModal(d)}
${scripts(d)}`;
}

/* PÁGINA DE PROYECTO                                                  */
/* ------------------------------------------------------------------ */
function specsBlock(rows) {
  return `<dl class="specs">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

function processBlock(steps, a) {
  if (!steps || !steps.length) return '';
  return `<section class="p-block" aria-labelledby="proc-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="proc-title">${t('Proceso', 'Process')}</h2><p class="rv rv-d1 ash">${t('Flipbooks de Houdini y pases del plano. Cambia de pestaña para verlos.', 'Houdini flipbooks and passes. Switch tabs to see each one.')}</p></div>
    <div class="process rv">
      <div class="process-tabs" role="tablist" aria-label="${t('Pasos del proceso', 'Process steps')}">
        ${steps.map(([ti, de], i) => `<button class="ptab" role="tab" aria-selected="${i === 0}"><span class="n">${String(i + 1).padStart(2, '0')}</span><span><b>${ti}</b><small>${de}</small></span><span class="bar"><i></i></span></button>`).join('\n        ')}
      </div>
      <div class="process-stage">
        ${steps.map(([ti, , f]) => `<video src="${a}media/process/${f}.mp4" poster="${a}media/process/${f}.jpg" muted playsinline preload="metadata" aria-label="${ti}"></video>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>`;
}

function nextBlock(slug, d) {
  const ALL = order();
  const i = ALL.findIndex(x => x.slug === slug);
  const n = ALL[(i + 1) % ALL.length];
  return `<a class="next" href="${R(d)}proyectos/${n.slug}.html" data-cursor="${t('Siguiente', 'Next')}">
  <div class="next-bg" aria-hidden="true"><img src="${A(d)}img/${n.key}.jpg" alt="" loading="lazy"></div>
  <div class="wrap"><span class="mono">${t('Siguiente proyecto', 'Next project')}</span><h2>${n.title}</h2></div>
</a>`;
}

function projectPage(p) {
  const d = L === 'es' ? 1 : 2, a = A(d), r = R(d);
  const page = `proyectos/${p.slug}.html`;
  return `${head({ depth: d, page, og: p.key, title: `${p.title} · Martín Cid, FX Artist`, desc: `${p.lede} ${p.role}. ${p.software}.` })}
<body>
${nav(d, 'work', page)}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <p class="crumbs mono"><a href="${r}index.html#proyectos">${t('Proyectos', 'Projects')}</a><span>/</span><span>${p.title}</span></p>
    <h1 class="p-title" data-split>${p.title}</h1>
    <div class="p-sub">
      <p class="lede rv">${p.lede}</p>
      <div class="rv rv-d1">${specsBlock([[t('Contexto', 'Context'), p.context], [t('Año', 'Year'), p.year], [t('Mi papel', 'My role'), p.role], ['Software', p.software]])}</div>
    </div>
  </div>
</section>

<section class="p-main" aria-label="${t('Plano final', 'Final shot')}">
  <div class="wrap">
    <div class="player rv" data-player data-mode="${p.mode || 'ambient'}"${p.mode === 'preview' ? ` data-label="${t('Ver el corto con sonido', 'Watch the film with sound')}"` : ''} data-src="${a}media/${p.final}.mp4" data-poster="${a}img/${p.key}.jpg" style="--ar:${p.ar}"></div>
    <div class="caption mono"><span>${p.finalLabel || t('Plano final con sonido', 'Final shot with sound')} · ${p.dur}</span><span>${p.disciplines}</span></div>
  </div>
</section>

<section class="p-block" aria-labelledby="how-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="how-title">${t('Cómo lo hice', 'How I made it')}</h2><p class="kicker rv rv-d1">${p.context}</p></div>
    <div class="prose">
      ${p.body.map(x => `<p class="rv">${x}</p>`).join('\n      ')}
      <ul class="did">
        ${p.did.map(([k, v]) => `<li class="rv"><span class="t">${k}</span><p>${v}</p></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</section>

${p.gallery ? `<section class="p-block" aria-labelledby="gal-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="gal-title">${p.gallery.title}</h2><p class="rv rv-d1 ash">${p.gallery.note}</p></div>
    <div class="gal">
      <figure class="gal-model rv"><img src="${a}img/${p.gallery.model[0]}.jpg?v=${V}" alt="${p.gallery.model[1]}" loading="lazy" width="800" height="544"><figcaption>${p.gallery.model[1]}</figcaption></figure>
      <ol class="gal-steps">
        ${p.gallery.steps.map(([f, c], i) => `<li class="rv${i % 2 ? ' rv-d1' : ''}"><img src="${a}img/${f}.jpg?v=${V}" alt="${c}" loading="lazy"><span class="mono">0${i + 1}</span><p>${c}</p></li>`).join('\n        ')}
      </ol>
    </div>
  </div>
</section>` : ''}

${p.compare ? `<section class="p-block" aria-labelledby="cmp-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="cmp-title">${t('Original y recreación', 'Original vs. recreation')}</h2><p class="rv rv-d1 ash">${t('Los dos vídeos van sincronizados frame a frame.', 'Both videos are synced frame by frame.')}</p></div>
    <div class="compare rv" style="--ar:${p.compare.ar}" tabindex="0" role="slider" aria-label="${t('Comparar', 'Compare')}: ${p.compare.la} / ${p.compare.lb}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
      <video src="${a}media/process/${p.compare.b}.mp4" poster="${a}media/process/${p.compare.b}.jpg" muted loop playsinline preload="metadata"></video>
      <video class="top" src="${a}media/process/${p.compare.a}.mp4" poster="${a}media/process/${p.compare.a}.jpg" muted loop playsinline preload="metadata"></video>
      <span class="lab l">${p.compare.la}</span><span class="lab r">${p.compare.lb}</span>
      <div class="handle"><span class="knob"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
    </div>
    <p class="compare-note mono">${p.compare.note}</p>
  </div>
</section>` : ''}

${p.breakdown ? `<section class="p-block" aria-labelledby="bd-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="bd-title">Breakdown</h2><p class="rv rv-d1 ash">${p.breakdown.note}</p></div>
    <div class="player rv" data-player data-mode="ambient" data-sound="none" data-src="${a}media/${p.breakdown.src}.mp4" data-poster="${a}img/${p.breakdown.src}.jpg" style="aspect-ratio:16/9"></div>
  </div>
</section>` : ''}

${p.tv ? `<section class="p-block" aria-labelledby="tv-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="tv-title">${p.tv.title}</h2><p class="rv rv-d1 ash">${p.tv.note}</p></div>
    ${p.tv.groups.map(g => `<div class="tv-group">
      <h3 class="tv-h rv">${g.h}</h3>${g.note ? `
      <p class="tv-note rv">${g.note}</p>` : ''}
      <div class="clips">
        ${g.items.map(([f, h, tx, ar, cls], i) => `<div class="clip${cls ? ' ' + cls : ''} rv${i % 2 ? ' rv-d1' : ''}">
          <div class="player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/${f}.mp4" data-poster="${a}img/${f}.jpg" style="--ar:${ar}"></div>
          ${!h ? '' : cls === 'side' ? `<div><h3>${h}</h3><p>${tx}</p></div>` : `<h3>${h}</h3><p>${tx}</p>`}
        </div>`).join('\n        ')}
      </div>
    </div>`).join('\n    ')}
  </div>
</section>` : ''}

${processBlock(p.process, a)}
${nextBlock(p.slug, d)}
${footer(d)}
</main>
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
/* RAMEN FOR TWO                                                       */
/* ------------------------------------------------------------------ */
function ramenPage() {
  const d = L === 'es' ? 1 : 2, a = A(d);
  const page = 'proyectos/ramen-for-two.html';
  const shots = [
    ['underwater', t('Bajo el agua', 'Underwater'), t('Burbujas: humo con Pyro que arrastra partículas.', 'Bubbles: Pyro smoke driving particles.'), t('Burbujas estilizadas: simulación de humo con Pyro y partículas advectadas que hacen de burbujas.', 'Stylized bubbles: a Pyro smoke sim with advected particles acting as bubbles.')],
    ['stove', t('El fogón', 'The stove'), t('Llama de gas estilizada con Pyro.', 'Stylized Pyro gas flame.'), t('Pyro estilizado: todas las simulaciones, el lookdev y el pipeline de comp.', 'Stylized Pyro: all simulations, lookdev and comp pipeline.')],
    ['pot', t('La olla', 'The pot'), t('Pyro, espuma y agua que se desborda con Flip.', 'Pyro, plus FLIP foam and water boiling over.'), t('Todos los FX: Pyro estilizado, espuma con Flip, agua que se desborda con Flip y burbujas procedurales.', 'All FX: stylized Pyro, FLIP foam, FLIP water boiling over and procedural bubbles.')],
    ['pan', t('La sartén', 'The pan'), t('Llamarada con Pyro al prender la sartén.', 'Pyro flare-up as the pan catches fire.'), t('Pyro estilizado: todas las simulaciones, el lookdev y el pipeline de comp.', 'Stylized Pyro: all simulations, lookdev and comp pipeline.')],
    ['fire', t('El incendio', 'The fire'), t('Fuego acuarela que llena el plano.', 'Watercolor fire filling the frame.'), t('Pyro estilizado tipo acuarela: todas las simulaciones, el lookdev y el pipeline de comp.', 'Watercolor-style Pyro: all simulations, lookdev and comp pipeline.')],
    ['bowl', t('El bol de ramen', 'The ramen bowl'), t('Fideos con Vellum, caldo, vapor y velas.', 'Vellum noodles, broth, steam and candles.'), t('Todos los FX: llama de vela y vapor con Pyro, fideos con Vellum softbody y simulación de fluidos del caldo.', 'All FX: Pyro candle flame and steam, Vellum softbody noodles and fluid sim for the broth.')],
  ];
  const W = [
    ['win', t('Candidata a mejor cortometraje de animación', 'Best Animated Short Film candidate'), t('Premios Goya', 'Goya Awards')],
    ['win', t('Ganador · Mejor cortometraje de animación nacional', 'Winner · Best National Animation Short'), 'Mundos Digitales 2026'],
    ['win', t('Ganador', 'Winner'), 'BARCIFF · Barcelona Indie Filmmakers Fest 2026'],
    ['win', t('Accésit · Culinary Award', 'Accésit · Culinary Award'), 'Kursaal-Art Film Festival San Sebastián 2026'],
    ['win', 'Best Film · Best Drama', 'NYC Student Film Festival'],
    ['win', t('Candidato a mejor cortometraje', 'Best Short Film candidate'), t('32 Premios Forqué', '32nd Forqué Awards')],
  ];
  const sel = t('Selección oficial', 'Official selection');
  const S = ['Festival de Sitges 2026', 'Animac · Lleida', t('Premios Lorca 2026', 'Lorca Awards 2026'), t('Luleå International Film Festival, Suecia', 'Luleå International Film Festival, Sweden'),
    'KISFF · Kyiv International Short Film Festival', 'Athens Animfest', 'Out on Film · Atlanta', 'Gilbert Baker Film Festival', 'Animarte 2026', 'Filmets Badalona',
    'Blanes Costa Brava International Film Festival', 'Cerdanya Film Festival 2026', 'Festival Oriana 2026', 'NIFF', t('Premios Pávez', 'Pávez Awards'), 'CinHomo',
    t('XXVI Certamen de Cine Corto', 'XXVI Certamen de Cine Corto'), 'Animainzón · Animed · VAFF · SEFF · VAFI & RAFI · Caóstica · Colors of Love · Castillo de Jaraba'];
  return `${head({ depth: d, page, og: 'ramen', title: t('Ramen for Two · Martín Cid, Lead FX Artist', 'Ramen for Two · Martín Cid, Lead FX Artist'),
    desc: t('Ramen for Two, cortometraje de animación de La Salle y Brooder Lab candidato a los Premios Goya. Martín Cid fue Lead FX Artist: Pyro estilizado tipo acuarela, Flip y Vellum. Tráiler, planos de FX y premios.',
      'Ramen for Two, a Goya Awards candidate animated short by La Salle and Brooder Lab. Martín Cid was Lead FX Artist: watercolor-style Pyro, FLIP and Vellum. Trailer, FX shots and awards.') })}
<body>
${nav(d, 'work', page)}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <p class="crumbs mono"><a href="${R(d)}index.html#proyectos">${t('Proyectos', 'Projects')}</a><span>/</span><span>Ramen for Two</span></p>
    <h1 class="p-title" data-split>Ramen for Two</h1>
    <div class="p-sub">
      <div><p class="lede rv">${t('Un corto de animación estilizado sobre una pareja, una cocina y un fuego que se come la escena. Fue mi proyecto de final de carrera, y yo me encargué de los efectos.',
        'A stylized animated short about a couple, a kitchen and a fire that takes over the scene. It was my graduation project, and I was in charge of the effects.')}</p>
      <a class="hero-laurels rv" href="#aw-title" aria-label="${t('Ver premios y festivales', 'See awards and festivals')}">${['goya|' + t('goya', 'goya-en'), 'mundos|mundos', 'barciff|barciff', 'kursaal|kursaal', 'forque|forque'].map(x => `<img src="${a}img/laurels/${x.split('|')[1]}.webp" alt="" loading="eager">`).join('')}</a></div>
      <div class="rv rv-d1">${specsBlock([[t('Contexto', 'Context'), t('Proyecto final de grado · La Salle URL · Brooder Lab', 'Graduation film · La Salle URL · Brooder Lab')], [t('Año', 'Year'), '2024 – 2025'], [t('Mi papel', 'My role'), 'Lead FX Artist'], ['Software', 'Houdini · Maya · Nuke']])}</div>
    </div>
  </div>
</section>

<section class="p-main" id="trailer" aria-label="${t('Tráiler', 'Trailer')}">
  <div class="wrap">
    <div class="player rv" data-player data-mode="preview" data-label="${t('Ver con sonido', 'Play with sound')}" data-src="${a}media/ramen-trailer.mp4" data-poster="${a}img/ramen-trailer.jpg" style="--ar:1920/816"></div>
    <div class="caption mono"><span>${t('Tráiler oficial', 'Official trailer')} · 0:41</span><span>Brooder Lab · La Salle</span></div>
  </div>
</section>

<section class="p-block" aria-labelledby="role-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="role-title">${t('Mi papel', 'My role')}</h2><p class="kicker rv rv-d1">Lead FX Artist</p></div>
    <div class="prose">
      <p class="rv">${t('Era nuestro proyecto de final de carrera. Como <strong>Lead FX Artist</strong> organicé el departamento: repartí y revisé planos y monté un pipeline para que todos trabajáramos igual. Hice el I+D del look de los efectos y de cómo hacerlos, y <strong>la mayoría de los planos los hice yo</strong>.',
        'It was our graduation film. As <strong>Lead FX Artist</strong> I ran the department: I assigned and reviewed shots and set up a pipeline so everyone worked the same way. I did the R&amp;D on the look of the effects and how to build them, and <strong>made most of the shots myself</strong>.')}</p>
      <ul class="did">
        <li class="rv"><span class="t">Pyro</span><p>${t('Fuego estilizado, llamas de gas, velas y vapor.', 'Stylized fire, gas flames, candles and steam.')}</p></li>
        <li class="rv"><span class="t">Flip</span><p>${t('Espuma y agua que se desborda en la olla.', 'Foam and water boiling over in the pot.')}</p></li>
        <li class="rv"><span class="t">Vellum</span><p>${t('Los fideos del ramen, como softbody.', 'The ramen noodles, as softbody.')}</p></li>
        <li class="rv"><span class="t">POP</span><p>${t('Burbujas bajo el agua.', 'Underwater bubbles.')}</p></li>
        <li class="rv"><span class="t">${t('Más', 'Also')}</span><p>${t('Modelado y texturas del horno, comp y edición.', 'Modeling and texturing of the oven, comp and editing.')}</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="fx-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="fx-title">${t('Mis planos', 'My shots')}</h2><p class="rv rv-d1 ash">${t('Toca un plano para verlo en grande.', 'Tap a shot to watch it big.')}</p></div>
    <ul class="shot-grid">
      ${shots.map(([f, h, de, full], i) => `<li class="rv${i % 3 ? ' rv-d' + (i % 3) : ''}"><button class="shot-card" data-open-shot data-src="${a}media/ramen-shots/${f}.mp4" data-src-sm="${a}media/ramen-shots/${f}-sm.mp4" data-title="${h}" data-desc="${full}">
        <span class="shot-thumb"><img src="${a}media/ramen-shots/${f}.jpg" alt="" width="960" height="406" loading="lazy"><span class="shot-play" aria-hidden="true">${ICO.play}</span></span>
        <span class="shot-txt"><b>${h}</b><span>${de}</span></span>
      </button></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="p-block" aria-labelledby="look-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="look-title">${t('Fuego estilizado', 'Stylized fire')}</h2><p class="kicker rv rv-d1">Houdini · Maya · Nuke</p></div>
    <div class="prose">
      <p class="rv">${t('El corto alterna dos looks: el presente, más realista, y los recuerdos, pintados en <strong>acuarela</strong>. El fuego tenía que funcionar en los dos. Lo simulé con Pyro en Houdini, lo rendericé en Maya y le di cada look en comp con Nuke.',
        'The film switches between two looks: the present, more realistic, and the memories, painted in <strong>watercolor</strong>. The fire had to work in both. I simulated it with Pyro in Houdini, rendered it in Maya and gave it each look in comp with Nuke.')}</p>
    </div>
  </div>
  <div class="wrap look-media">
    <div class="rv"><div class="player" data-player data-mode="ambient" data-src="${a}media/ramen-fire.mp4" data-poster="${a}img/ramen.jpg" style="--ar:1920/804"></div></div>
    <figure class="rv look-cmp">
      <div class="player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/process/ramen-fire-lookdev.mp4" data-poster="${a}media/process/ramen-fire-lookdev.jpg" style="aspect-ratio:16/9"></div>
      <span class="cmp-tag l">${t('Comp acuarela', 'Watercolor comp')}</span><span class="cmp-tag r">${t('Render de Maya', 'Maya render')}</span>
    </figure>
  </div>
</section>

<section class="p-block" aria-labelledby="aw-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="aw-title">${t('Recorrido en festivales', 'Festival run')}</h2><p class="rv rv-d1 ash">${t('Candidata a los Premios Goya y más de treinta festivales, entre ellos uno calificador para los Oscar, los BAFTA y los Goya.', 'A Goya Awards candidate and more than thirty festivals, including one that qualifies for the Oscars, BAFTAs and Goyas.')}</p></div>
    ${laurels(a, 4)}
    <ul class="awards-list">
      ${W.map(([c, k, f]) => `<li class="${c}"><small>${k}</small>${f}</li>`).join('\n      ')}
      ${S.map(f => `<li><small>${sel}</small>${f}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

${nextBlock('ramen-for-two', d)}
</main>
${footer(d)}
${shotModal()}
${scripts(d)}`;
}


/* ------------------------------------------------------------------ */
/* ZORBO'S REPAIRS                                                     */
/* ------------------------------------------------------------------ */
const ALIEN_STEPS = true;
function zorboPage() {
  const d = L === 'es' ? 1 : 2, a = A(d);
  const page = 'proyectos/zorbos-repairs.html';
  return `${head({ depth: d, page, og: 'zorbo', title: t('Zorbo’s Repairs · Martín Cid', 'Zorbo’s Repairs · Martín Cid'),
    desc: t('Zorbo’s Repairs, videojuego cooperativo en desarrollo de Martín Cid: diseño de juego, modelado, rig, animación y teaser.', 'Zorbo’s Repairs, a co-op video game in development by Martín Cid: game design, modeling, rigging, animation and teaser.') })}
<body>
${nav(d, 'work', page)}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <p class="crumbs mono"><a href="${R(d)}index.html#proyectos">${t('Proyectos', 'Projects')}</a><span>/</span><span>Zorbo’s Repairs</span></p>
    <h1 class="p-title" data-split>Zorbo’s Repairs</h1>
    <div class="p-sub">
      <p class="lede rv">${t('Un juego indie cooperativo de aliens torpes que reparan naves estrelladas en la Tierra, disfrazados de humanos.',
        'An indie co-op game about clumsy aliens who repair crashed ships on Earth, disguised as humans.')}</p>
      <div class="rv rv-d1">${specsBlock([[t('Tipo', 'Type'), t('Videojuego · proyecto personal', 'Video game · personal project')], [t('Estado', 'Status'), t('En desarrollo', 'In development')], [t('Jugadores', 'Players'), t('1 a 6, cooperativo', '1 to 6, co-op')], ['Software', 'Godot · Maya · ZBrush · Substance · Premiere']])}</div>
    </div>
  </div>
</section>

<section class="p-main" aria-label="Teaser">
  <div class="wrap">
    <div class="player rv" data-player data-mode="preview" data-label="${t('Ver con sonido', 'Play with sound')}" data-src="${a}media/zorbo/teaser.mp4" data-src-sm="${a}media/zorbo/teaser-sm.mp4" data-poster="${a}img/zorbo-teaser.jpg" style="aspect-ratio:16/9"></div>
    <div class="caption mono"><span>Teaser · 0:47</span><span>${t('Un vistazo al <b class="hl">juego en desarrollo</b>', 'A look at the <b class="hl">game in development</b>')}</span></div>
  </div>
</section>

<section class="p-block" aria-labelledby="role-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="role-title">${t('Qué hago', 'What I do')}</h2><p class="kicker rv rv-d1">${t('Todo el juego', 'The whole game')}</p></div>
    <div class="prose">
      <p class="rv">${t('Es un juego de física torpe y caos cooperativo: cargar piezas entre varios, no llamar la atención y despegar antes de que os descubran.',
        'It’s a game of clumsy physics and co-op chaos: carry parts together, don’t draw attention and take off before you get caught.')}</p>
      <ul class="did">
        <li class="rv"><span class="t">${t('Diseño', 'Design')}</span><p>${t('La idea, las mecánicas, los niveles y el documento de diseño.', 'The concept, mechanics, levels and the design document.')}</p></li>
        <li class="rv"><span class="t">${t('Personajes', 'Characters')}</span><p>${t('El alien y los humanos: esculpido, modelado, rig y animación en Maya.', 'The alien and the humans: sculpting, modeling, rigging and animation in Maya.')}</p></li>
        <li class="rv"><span class="t">${t('Mundo', 'World')}</span><p>${t('Naves, props y escenario, con su dirección visual.', 'Ships, props and set, with their visual direction.')}</p></li>
        <li class="rv"><span class="t">${t('Código', 'Code')}</span><p>${t('Programado en Godot con ayuda de Claude.', 'Programmed in Godot with help from Claude.')}</p></li>
        <li class="rv"><span class="t">Teaser</span><p>${t('Grabación en el juego, montaje y sonido.', 'In-game capture, editing and sound.')}</p></li>
      </ul>
    </div>
  </div>
</section>

${ALIEN_STEPS ? `<section class="p-block" aria-labelledby="char-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="char-title">${t('El alien', 'The alien')}</h2><p class="kicker rv rv-d1">${t('Del boceto al juego', 'From sketch to game')}</p></div>
    <div class="prose"><p class="rv">${t('Lo dibujé a lápiz y lo llevé hasta el juego: modelado, rig y animación. Así se mueve: mira, salta, se agacha, saca la pistola y levanta algo con el rayo.', 'I drew it in pencil and took it all the way into the game: modeling, rigging and animation. This is how it moves: it looks around, jumps, crouches, draws the gun and lifts something with the beam.')}</p></div>
  </div>
  <div class="wrap">
    <ol class="steps has-wide rv">
      <li><figure><div class="st-media st-paper"><img src="${a}img/zorbo/alien-sketch.jpg" alt="${t('Boceto a lápiz del alien', 'Pencil sketch of the alien')}" width="950" height="1000" loading="lazy"></div><figcaption class="mono">${t('Boceto', 'Sketch')}</figcaption></figure></li>
      <li class="st-wide"><figure><div class="player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/zorbo/alien-demo.mp4" data-src-sm="${a}media/zorbo/alien-demo-sm.mp4" data-poster="${a}img/zorbo/alien-demo.jpg" style="aspect-ratio:16/9"></div><figcaption class="mono st-cap"><span>${t('En el juego', 'In the game')}</span><span class="color-sync" aria-hidden="true" data-color-sync>${['74c74a','4a9be0','9a6ad9','f08a3c','ea6fae','e3c23a','3fc2b0','e05555'].map((c,i)=>`<i data-ci="${i}" style="--c:#${c}"></i>`).join('')}</span></figcaption></figure></li>
    </ol>
  </div>
</section>

` : ''}${nextBlock('zorbos-repairs', d)}
</main>
${footer(d)}
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
/* NODAL · DISEÑO WEB                                                  */
/* ------------------------------------------------------------------ */
function nodalPage() {
  const d = L === 'es' ? 1 : 2, a = A(d);
  const page = 'proyectos/nodal.html';
  const web = 'https://nodalagency.es/';
  return `${head({ depth: d, page, og: 'nodal', title: t('NODAL · Martín Cid, director creativo', 'NODAL · Martín Cid, creative director'),
    desc: t('Martín Cid es director creativo de NODAL, una agencia de webs, apps y automatizaciones: identidad, dirección de arte, la web de la agencia y su mascota.', 'Martín Cid is creative director at NODAL, a web, app and automation agency: identity, art direction, the agency website and its mascot.') })}
<body>
${nav(d, 'work', page)}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <p class="crumbs mono"><a href="${R(d)}index.html#proyectos">${t('Proyectos', 'Projects')}</a><span>/</span><span>NODAL</span></p>
    <h1 class="p-title" data-split>NODAL</h1>
    <div class="p-sub">
      <p class="lede rv">${t('Soy director creativo de NODAL, una agencia de webs, apps y automatizaciones. Llevo la parte visual de cada proyecto: la identidad, la dirección de arte y el movimiento.',
        'I’m creative director at NODAL, a web, app and automation agency. I lead the visual side of every project: identity, art direction and motion.')}</p>
      <div class="rv rv-d1">${specsBlock([[t('Rol', 'Role'), t('Director creativo', 'Creative director')], [t('Año', 'Year'), '2026'], [t('Qué hago', 'What I do'), t('Diseño web, dirección de arte, motion', 'Web design, art direction, motion')], ['Web', '<a href="' + web + '" target="_blank" rel="noopener">nodalagency.es ↗</a>']])}</div>
    </div>
  </div>
</section>

<section class="p-main" aria-label="${t('La portada de NODAL', 'The NODAL homepage')}">
  <div class="wrap">
    <div class="browser rv">
      <div class="browser-bar" aria-hidden="true"><i></i><i></i><i></i><span>nodalagency.es</span></div>
      <div class="player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/nodal/landing.mp4" data-src-sm="${a}media/nodal/landing-sm.mp4" data-poster="${a}img/nodal/landing.jpg" style="aspect-ratio:16/9"></div>
    </div>
    <div class="visit rv"><a class="btn btn-solid" href="${web}" target="_blank" rel="noopener">${t('Visitar la web', 'Visit the site')} <span class="arrow">${arrow}</span></a></div>
  </div>
</section>

<section class="p-block" aria-labelledby="brand-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="brand-title">${t('La marca', 'The brand')}</h2><p class="kicker rv rv-d1">${t('Dos colores y una idea', 'Two colors and one idea')}</p></div>
    <div class="prose"><p class="rv">${t('Una imagen moderna pero seria: minimalista, monocroma y con una sola idea detrás, el nodo.', 'A modern but serious image: minimal, monochrome and built on a single idea, the node.')}</p></div>
  </div>
  <div class="wrap">
    <div class="brand-board rv">
      <div class="bb-logo">
        <svg viewBox="0 0 100 100" aria-hidden="true"><g class="bn-n"><line x1="21.5" y1="21.5" x2="21.5" y2="78.5"/><line x1="78.5" y1="21.5" x2="78.5" y2="78.5"/><line x1="21.5" y1="21.5" x2="78.5" y2="78.5"/><circle cx="21.5" cy="21.5" r="21.5"/><circle cx="78.5" cy="21.5" r="21.5"/><circle cx="21.5" cy="78.5" r="21.5"/><circle cx="78.5" cy="78.5" r="21.5"/></g></svg>
        <div><p class="bb-word">NODAL</p><p class="bb-tag">Intelligence applied.</p></div>
      </div>
      <div class="bb-colors">
        <div class="bb-sw bb-bone"><span>#F4F4F2</span><span>${t('Fondo', 'Background')}</span></div>
        <div class="bb-sw bb-ink"><span>#000000</span><span>${t('Tinta', 'Ink')}</span></div>
      </div>
      <div class="bb-type">
        <div><p class="bb-aa bb-grotesk">AA</p><p class="bb-meta">Space Grotesk Bold<br>${t('Títulos, siempre en mayúsculas', 'Titles, always uppercase')}</p></div>
        <div><p class="bb-aa bb-mono">Aa</p><p class="bb-meta">Geist Mono Medium<br>${t('Todo lo demás', 'Everything else')}</p></div>
      </div>
    </div>
    <div class="brand-idea rv">
      <svg class="bi-graph" viewBox="40 34 520 296" role="img" aria-label="${t('Diseño, tecnología e IA conectados en un nodo: la N de NODAL', 'Design, technology and AI connected in one node: the N of NODAL')}">
        <path class="bi-wire" d="M150 96 C 150 150, 230 170, 300 170"/>
        <path class="bi-wire" d="M450 96 C 450 150, 370 170, 300 170"/>
        <path class="bi-wire" d="M300 270 L 300 170"/>
        <g class="bi-node"><rect x="50" y="46" width="200" height="50" rx="25"/><text x="150" y="78">${t('DISEÑO', 'DESIGN')}</text></g>
        <g class="bi-node"><rect x="350" y="46" width="200" height="50" rx="25"/><text x="450" y="78">${t('TECNOLOGÍA', 'TECHNOLOGY')}</text></g>
        <g class="bi-node"><rect x="230" y="270" width="140" height="50" rx="25"/><text x="300" y="302">IA</text></g>
        <circle class="bi-hub" cx="300" cy="170" r="52"/>
        <svg x="270" y="140" width="60" height="60" viewBox="0 0 100 100"><g class="bn-n"><line x1="21.5" y1="21.5" x2="21.5" y2="78.5"/><line x1="78.5" y1="21.5" x2="78.5" y2="78.5"/><line x1="21.5" y1="21.5" x2="78.5" y2="78.5"/><circle cx="21.5" cy="21.5" r="21.5"/><circle cx="78.5" cy="21.5" r="21.5"/><circle cx="21.5" cy="78.5" r="21.5"/><circle cx="78.5" cy="78.5" r="21.5"/></g></svg>
      </svg>
      <div class="bi-text">
        <p class="bi-def"><b>nodo</b> · ${t('del latín <i>nodus</i>, «nudo». Punto de conexión donde confluyen los elementos de un sistema.', 'from Latin <i>nodus</i>, “knot”. A point of connection where the parts of a system meet.')}</p>
        <ul class="did">
          <li><span class="t">${t('Equipo', 'Team')}</span><p>${t('Somos tres socios con tres oficios: diseño, desarrollo y sistemas con IA. NODAL es el punto donde se unen.', 'Three partners, three crafts: design, development and AI systems. NODAL is where they meet.')}</p></li>
          <li><span class="t">${t('Oficio', 'Craft')}</span><p>${t('Las herramientas con las que trabajamos, de Houdini y Nuke a los flujos de IA, funcionan por nodos.', 'The tools we work with, from Houdini and Nuke to AI workflows, are node-based.')}</p></li>
          <li><span class="t">${t('Estética', 'Look')}</span><p>${t('La N del logo son cuatro nodos y tres conexiones. En la web, las secciones orbitan alrededor de la mascota unidas por hilos.', 'The N in the logo is four nodes and three links. On the site, the sections orbit the mascot, tied to it by threads.')}</p></li>
        </ul>
      </div>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="mascot-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="mascot-title">${t('La mascota', 'The mascot')}</h2><p class="kicker rv rv-d1">${t('Del boceto a la web', 'From sketch to the web')}</p></div>
    <div class="prose">
      <p class="rv">${t('La portada la diseñé yo, y su protagonista es la mascota de la agencia. De un <strong>boceto mío</strong> salió una mascota digital con personalidad, que además sirve para navegar por la web. La animé y programé con ayuda de IA.',
        'I designed the homepage, and its star is the agency mascot. <strong>One of my sketches</strong> became a digital mascot with a personality that also helps you get around the site. I animated and coded it with AI help.')}</p>
      <ul class="did">
        <li class="rv"><span class="t">${t('Menú', 'Menu')}</span><p>${t('No es solo decorativa: es el menú de la web. A su alrededor orbitan las secciones, unidas a ella por nodos, y desde la portada llevan a cualquier parte. Una forma original de moverse por la web.', 'It isn’t just decoration: it’s the site’s menu. The sections orbit around it, tied to it by nodes, and take you anywhere from the homepage. An original way to get around the site.')}</p></li>
        <li class="rv"><span class="t">${t('Sola', 'Idle')}</span><p>${t('Flota, gira las antenas y parpadea.', 'It floats, spins its antennae and blinks.')}</p></li>
        <li class="rv"><span class="t">${t('Cursor', 'Cursor')}</span><p>${t('Se sorprende cuando lo mueves y lo sigue con la mirada.', 'It gets startled when you move it and follows it with its eye.')}</p></li>
        <li class="rv"><span class="t">${t('Botón', 'Button')}</span><p>${t('Al pasar por «Contacta ya», la pupila se agranda: está atenta.', 'Hover “Contacta ya” and its pupil widens: it’s paying attention.')}</p></li>
      </ul>
    </div>
  </div>
  <div class="wrap">
    <figure class="mascot-proc rv">
      <div class="mp-sketch"><img src="${a}img/nodal/mascot-sketch.jpg" alt="${t('Tres bocetos de la mascota de NODAL en mi libreta; el elegido es el segundo', 'Three sketches of the NODAL mascot in my notebook; the chosen one is the second')}" width="1400" height="855" loading="lazy"><span class="mp-tag mono">${t('Bocetos', 'Sketches')}</span></div>
      <div class="mp-final" data-mascot>
        <svg viewBox="-50 -60 500 520" role="img" aria-label="${t('La mascota de NODAL, versión final', 'The NODAL mascot, final version')}"><g class="mp-group"><g class="mp-ant"><line x1="200" y1="190" x2="40" y2="50" stroke="#0b0a09" stroke-width="6" stroke-linecap="round"/><line x1="200" y1="190" x2="360" y2="50" stroke="#0b0a09" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="50" r="10" fill="#0b0a09"/><circle cx="360" cy="50" r="10" fill="#0b0a09"/><line x1="200" y1="190" x2="200" y2="374" stroke="#0b0a09" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="386" r="12" fill="#0b0a09"/></g><circle cx="200" cy="190" r="130" fill="#0b0a09"/><ellipse class="mp-pupil" cx="185" cy="180" rx="24" ry="24" fill="#f3f2ef"/></g></svg>
        <span class="mp-tag mono">${t('Versión final', 'Final version')}</span>
      </div>
      <figcaption>${t('Mis bocetos a boli: tres opciones. Me quedé con la segunda y la llevé a digital.', 'My pen sketches: three options. I picked the second one and took it digital.')}</figcaption>
    </figure>
  </div>
</section>

<section class="p-block" aria-labelledby="client-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="client-title">${t('Para clientes', 'For clients')}</h2></div>
    <article class="client rv">
      <div class="client-media"><div class="player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/nodal/maderauco.mp4" data-src-sm="${a}media/nodal/maderauco-sm.mp4" data-poster="${a}img/nodal/maderauco-web.jpg" style="aspect-ratio:16/9"></div></div>
      <div>
        <h3>MADERAUCO</h3>
        <p class="ash">${t('Maderera de Talca, Chile', 'Timber company in Talca, Chile')}</p>
        <p>${t('Les hice un rebranding: logo nuevo, tipografía y colores de marca. Con esa identidad diseñé su web entera, y en la portada añadimos un tronco que gira hasta convertirse en un tablón con su nombre.',
          'I rebranded them: a new logo, typefaces and brand colors. With that identity I designed their whole website, and on the home page we added a log that spins until it turns into a plank with their name.')}</p>
      </div>
    </article>
    <div class="mad-brand rv">
      <div class="mb-logos">
        <figure class="mb-old"><img src="${a}img/nodal/maderauco-logo-antes.jpg" alt="${t('Logo anterior de MADERAUCO', 'Previous MADERAUCO logo')}" width="900" height="396" loading="lazy"><figcaption class="mono">${t('Antes', 'Before')}</figcaption></figure>
        <figure class="mb-new"><img src="${a}img/nodal/maderauco-logo.jpg" alt="${t('Logo nuevo de MADERAUCO: un paquete de tablas con la M en el frente y la silueta de Chile', 'New MADERAUCO logo: a bundle of planks with the M on the front and the outline of Chile')}" width="1200" height="400" loading="lazy"><figcaption class="mono">${t('Ahora', 'Now')}</figcaption></figure>
      </div>
      <div class="mb-colors">${[['F8F4EC', t('Crema', 'Cream'), 0], ['845A2F', t('Madera', 'Wood'), 1], ['2E4238', t('Pinar', 'Pine'), 1], ['18261E', t('Tinta', 'Ink'), 1]].map(([c, n, d]) => `<div class="mb-sw${d ? ' d' : ''}" style="background:#${c}"><span>${n}</span><span>#${c}</span></div>`).join('')}</div>
      <div class="mb-type">
        <div><p class="mb-aa mb-bs">AA</p><p class="mb-meta">Big Shoulders Display<br>${t('Títulos', 'Headings')}</p></div>
        <div><p class="mb-aa mb-ps">Aa</p><p class="mb-meta">Public Sans<br>${t('Texto', 'Body text')}</p></div>
      </div>
    </div>
  </div>
</section>

${nextBlock('nodal', d)}
</main>
${footer(d)}
${scripts(d)}`;
}

function unrealPage() {
  const d = L === 'es' ? 1 : 2, a = A(d);
  const page = 'proyectos/unreal.html';
  return `${head({ depth: d, page, og: 'unreal', title: t('Unreal Engine · Martín Cid', 'Unreal Engine · Martín Cid'),
    desc: t('Proyectos de Martín Cid en Unreal Engine: una cinemática hecha en solitario con MetaHuman y Megascans, y planos del espacio para un corto.', 'Martín Cid’s Unreal Engine projects: a solo cinematic made with MetaHuman and Megascans, and space shots for a short film.') })}
<body>
${nav(d, 'work', page)}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <p class="crumbs mono"><a href="${R(d)}index.html#proyectos">${t('Proyectos', 'Projects')}</a><span>/</span><span>Unreal Engine</span></p>
    <h1 class="p-title" data-split>Unreal Engine</h1>
    <div class="p-sub">
      <p class="lede rv">${t('Una cinemática fotorrealista que hice yo solo en Unreal Engine, y planos del espacio para un corto.', 'A photorealistic cinematic I made on my own in Unreal Engine, plus space shots for a short film.')}</p>
      <div class="rv rv-d1">${specsBlock([[t('Tipo', 'Type'), t('Proyectos de la carrera · La Salle', 'University projects · La Salle')], [t('Mi papel', 'My role'), t('Cinemática en solitario', 'Solo cinematic')], ['Software', 'Unreal Engine · MetaHuman · Megascans']])}</div>
    </div>
  </div>
</section>

<section class="p-main" aria-label="${t('Cinemática', 'Cinematic')}">
  <div class="wrap">
    <div class="player rv" data-player data-mode="preview" data-label="${t('Ver con sonido', 'Play with sound')}" data-src="${a}media/unreal/cinematica.mp4" data-src-sm="${a}media/unreal/cinematica-sm.mp4" data-poster="${a}img/unreal/cine.jpg" style="aspect-ratio:16/9"></div>
    <div class="caption mono"><span>${t('Cinemática', 'Cinematic')} · 0:29</span></div>
  </div>
</section>

<section class="p-block" aria-labelledby="role-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="role-title">${t('La cinemática', 'The cinematic')}</h2></div>
    <div class="prose">
      <p class="rv">${t('Un señor en un váter en plena naturaleza. Un glitch y, con el mismo encuadre, se revela la verdad.',
        'An old man on a toilet out in nature. A glitch and, in the same framing, the truth comes out.')}</p>
      <ul class="did">
        <li class="rv"><span class="t">${t('Bosque', 'Forest')}</span><p>${t('Assets de Megascans con el terreno y el foliage de Unreal.', 'Megascans assets with Unreal’s terrain and foliage tools.')}</p></li>
        <li class="rv"><span class="t">MetaHuman</span><p>${t('Creé al señor en MetaHuman Creator y lo animé en Unreal.', 'I created the man in MetaHuman Creator and animated him in Unreal.')}</p></li>
        <li class="rv"><span class="t">${t('Búnker', 'Bunker')}</span><p>${t('Montaje del set, con modelado y texturas propias.', 'Set dressing, with my own modeling and texturing.')}</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="cut-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="cut-title">Match cut</h2><p class="rv rv-d1 ash">${t('El mismo plano, antes y después del glitch.', 'The same shot, before and after the glitch.')}</p></div>
    <div class="match rv">
      <figure><img src="${a}img/unreal/bosque.jpg" alt="${t('El señor en el váter, en el bosque', 'The man on the toilet, in the forest')}" width="1280" height="720" loading="lazy"></figure>
      <figure><img src="${a}img/unreal/bunker.jpg" alt="${t('El mismo encuadre: el señor con gafas de VR en un búnker de ciencia ficción', 'Same framing: the man wearing a VR headset in a sci-fi bunker')}" width="1280" height="720" loading="lazy"></figure>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="space-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="space-title">${t('Planos del espacio', 'Space shots')}</h2></div>
    <div class="prose">
      <p class="rv">${t('Tres planos hechos por mí que abren un corto de ciencia ficción en Unreal Engine.',
        'Three shots I made that open a sci-fi short in Unreal Engine.')}</p>
    </div>
  </div>
  <div class="wrap">
    <div class="player rv space-player" data-player data-mode="ambient" data-sound="none" data-src="${a}media/unreal/espacio.mp4" data-src-sm="${a}media/unreal/espacio-sm.mp4" data-poster="${a}img/unreal/espacio.jpg" style="aspect-ratio:16/9"></div>
  </div>
</section>

${contactBanner(d)}
</main>
${footer(d)}
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
/* AVISO LEGAL, PRIVACIDAD Y COOKIES                                   */
/* ------------------------------------------------------------------ */
function legalPage() {
  const d = L === 'es' ? 0 : 1, a = A(d);
  const sec = (h, ps) => `<h2>${h}</h2>${ps.map(x => `<p>${x}</p>`).join('')}`;
  const mail = `<a href="mailto:${SITE.email}">${SITE.email}</a>`;
  const body = L === 'es' ? [
    sec('Titular', [`Esta web es el portfolio personal de <strong>Martín Cid Chico</strong>, residente en Barcelona (España). Contacto: ${mail}.`,
      'La web no vende productos ni servicios: su único fin es mostrar mi trabajo como FX Artist y facilitar el contacto profesional.']),
    sec('Propiedad intelectual', ['Los planos, vídeos, breakdowns, flipbooks, textos y diseño de esta web son obra mía, salvo donde se indique. No se pueden reproducir ni distribuir sin permiso.',
      '«Ramen for Two» es un cortometraje de La Salle – Universitat Ramon Llull y Brooder Lab, hecho por un equipo de estudiantes. Aquí se muestran el tráiler, fragmentos y los efectos que hice como Lead FX Artist, con fines de portfolio.',
      '«Fire Rain» es un trabajo en pareja: la lluvia y el terreno son de Mitch Gibbs. Cuatro de los planos se hicieron en el FX Masters Program de Double Jump Academy.',
      'El plano de referencia de «The Batman» (2022) pertenece a sus titulares (Warner Bros.) y se muestra solo como cita para comparar, con fines educativos y de análisis. Los logotipos de festivales y premios pertenecen a sus organizadores.']),
    sec('Privacidad', ['Esta web <strong>no tiene formularios ni recoge datos personales</strong>. No hay registro de usuarios, ni analítica, ni publicidad.',
      `Si me escribes por email, usaré tu dirección y lo que me cuentes solo para responderte y para gestionar una posible colaboración o proceso de selección. No los cedo a nadie. Puedes pedir que los borre, acceder a ellos o corregirlos escribiendo a ${mail}. Si crees que no se han tratado bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).`,
      'El servidor donde se aloja la web puede guardar registros técnicos de acceso (como la dirección IP) durante un tiempo limitado por motivos de seguridad. Yo no los uso para identificar a nadie.']),
    sec('Cookies', ['Esta web <strong>no usa cookies</strong>, ni propias ni de terceros, y no guarda nada en tu navegador, así que no necesita un banner de consentimiento.',
      'Las tipografías están alojadas en esta misma web: no se hacen peticiones a Google Fonts ni a otros servicios. Los enlaces a LinkedIn y YouTube solo te llevan a esas webs cuando haces clic; a partir de ahí se aplican sus propias políticas.']),
    sec('Enlaces externos', ['Esta web enlaza a LinkedIn y YouTube. No me hago responsable del contenido de esas páginas.']),
  ] : [
    sec('Owner', [`This website is the personal portfolio of <strong>Martín Cid Chico</strong>, based in Barcelona (Spain). Contact: ${mail}.`,
      'The site does not sell any products or services: its only purpose is to show my work as an FX Artist and make professional contact easy.']),
    sec('Intellectual property', ['The shots, videos, breakdowns, flipbooks, text and design on this site are my own work unless stated otherwise. They may not be reproduced or distributed without permission.',
      '“Ramen for Two” is a short film by La Salle – Universitat Ramon Llull and Brooder Lab, made by a team of students. The trailer, excerpts and the effects I made as Lead FX Artist are shown here for portfolio purposes.',
      '“Fire Rain” is a pair project: the rain and terrain are by Mitch Gibbs. Four of the shots were made in the Double Jump Academy FX Masters Program.',
      'The reference shot from “The Batman” (2022) belongs to its rights holders (Warner Bros.) and is shown only as a quotation for comparison, for educational and analysis purposes. Festival and award logos belong to their organisers.']),
    sec('Privacy', ['This site <strong>has no forms and collects no personal data</strong>. There are no user accounts, no analytics and no advertising.',
      `If you email me, I’ll use your address and what you tell me only to reply and to handle a possible collaboration or hiring process. I don’t share it with anyone. You can ask me to access, correct or delete it at ${mail}. If you think it hasn’t been handled properly, you can complain to the Spanish Data Protection Agency (aepd.es).`,
      'The server hosting the site may keep technical access logs (such as IP addresses) for a limited time for security reasons. I don’t use them to identify anyone.']),
    sec('Cookies', ['This site <strong>does not use cookies</strong>, first-party or third-party, and stores nothing in your browser, so it doesn’t need a consent banner.',
      'Fonts are hosted on this same site: no requests are made to Google Fonts or other services. The LinkedIn and YouTube links only take you to those sites when you click them; from then on their own policies apply.']),
    sec('External links', ['This site links to LinkedIn and YouTube. I am not responsible for the content of those pages.']),
  ];
  return `${head({ depth: d, page: 'legal.html', title: t('Aviso legal y privacidad · Martín Cid', 'Legal & privacy · Martín Cid'),
    desc: t('Titular, propiedad intelectual, privacidad y cookies del portfolio de Martín Cid. La web no usa cookies ni recoge datos.', 'Owner, intellectual property, privacy and cookies for Martín Cid’s portfolio. The site uses no cookies and collects no data.') })}
<body>
${nav(d, '', 'legal.html')}
<main id="main">
<section class="p-hero">
  <div class="wrap">
    <h1 class="p-title legal-title">${t('Aviso legal', 'Legal')}</h1>
    <p class="mono ash">${t('Última actualización: diciembre de 2026', 'Last updated: December 2026')}</p>
  </div>
</section>
<section class="p-block legal"><div class="wrap"><div class="prose legal-prose">${body.join('\n')}</div></div></section>
${footer(d)}
</main>
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
for (const lang of ['es', 'en']) {
  L = lang;
  const base = lang === 'es' ? '' : 'en/';
  mkdirSync(base + 'proyectos', { recursive: true });
  writeFileSync(base + 'index.html', indexAt(lang === 'es' ? 0 : 1));
  projects().forEach(p => writeFileSync(`${base}proyectos/${p.slug}.html`, projectPage(p)));
  writeFileSync(`${base}proyectos/ramen-for-two.html`, ramenPage());
  writeFileSync(`${base}proyectos/zorbos-repairs.html`, zorboPage());
  writeFileSync(`${base}proyectos/nodal.html`, nodalPage());
  writeFileSync(`${base}proyectos/unreal.html`, unrealPage());
  writeFileSync(`${base}legal.html`, legalPage());
  [['about', 'sobre-mi.html'], ['contact', 'contacto.html']].forEach(([k, f]) => writeFileSync(base + f, screenPage(lang === 'es' ? 0 : 1, k)));
}
if (SITE.url) {
  const pages = ['', 'sobre-mi.html', 'contacto.html', 'legal.html', ...order().map(p => `proyectos/${p.slug}.html`)];
  writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'en/'].flatMap(l => pages.map(p => `  <url><loc>${SITE.url}/${l}${p}</loc></url>`)).join('\n')}\n</urlset>\n`);
  writeFileSync('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
  writeFileSync('CNAME', SITE.url.replace(/^https?:\/\//, '') + '\n');
}
console.log('ok: es + en');
