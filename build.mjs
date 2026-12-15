// Genera la web en español (raíz) y en inglés (/en/) a partir de los datos de abajo.
// Uso: node build.mjs   (sin dependencias)
import { writeFileSync, mkdirSync } from 'node:fs';

const V = Date.now().toString(36);
const SITE = {
  email: 'martin.cid.chico@gmail.com',
  linkedin: 'https://www.linkedin.com/in/martin-cid-chico/',
  youtube: 'https://www.youtube.com/watch?v=erKNSIRIPvA',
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
      breakdown: { src: 'ufo-breakdown', note: t('Breakdown del reel: pases de FX por separado, AOVs y montaje de capas.', 'Reel breakdown: separate FX passes, AOVs and layer build-up.') },
      process: [
        [t('Simulación RBD', 'RBD simulation'), t('Flipbook de la casa rompiéndose: cada material con su propia fractura y constraints.', 'Flipbook of the house breaking apart: each material with its own fracture and constraints.'), 'ufo-rbd'],
        [t('La magia', 'The magic'), t('Tornados, rayo y ondas de choque simulados por separado antes del render.', 'Tornadoes, beam and shockwaves simulated separately before rendering.'), 'ufo-magic'],
        [t('Capas en comp', 'Comp layers'), t('Las capas de energía renderizadas por separado para equilibrarlas en Nuke.', 'Energy layers rendered separately to balance them in Nuke.'), 'ufo-layers'],
      ],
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
        t('Lo hice para experimentar con herramientas de Houdini que todavía no había usado, sobre todo <strong>Vellum</strong>, el sistema de simulación de cuerpos blandos. Por eso el protagonista es un cerebro gelatinoso.',
          'I made it to experiment with Houdini tools I hadn’t used yet, above all <strong>Vellum</strong>, its softbody simulation system. That’s why the main character is a jelly-like brain.'),
        t('El personaje y el escenario son míos. El cerebro lo esculpí en <strong>ZBrush</strong> y le hice la retopología en <strong>Maya</strong>. La casa, el interior de una cabeza con un túnel, un sofá y una tele de carne, la modelé en Maya. Todo lo texturicé en <strong>Substance Painter</strong> y lo rendericé en <strong>Maya con Arnold</strong>.',
          'The character and the set are mine. I sculpted the brain in <strong>ZBrush</strong> and retopologized it in <strong>Maya</strong>. Its home, the inside of a head with a tunnel, a couch and a flesh TV, I modeled in Maya. I textured everything in <strong>Substance Painter</strong> and rendered it in <strong>Maya with Arnold</strong>.'),
        t('Para simular hice una escena de Houdini por plano. Importaba de Maya lo necesario, simplificaba la geometría para que simulara bien y, al terminar, transfería la geometría original con sus UVs a la versión simulada para volver a Maya y renderizar.',
          'For the simulations I set up one Houdini scene per shot. I brought in what I needed from Maya, simplified the geometry so it would simulate well and, once done, transferred the original geometry and its UVs onto the simulated version to take it back to Maya for rendering.'),
        t('<strong>Las patas.</strong> En lugar de hacer un rig y animarlo a mano, adapté un setup procedural de CGWiki a mi escena. Dibujo un <strong>path</strong> por donde tiene que caminar el cerebro, el sistema lo extiende para que haya uno por pata y los proyecta sobre el suelo para que se adapten a los escalones y a las irregularidades. Con <strong>VEX</strong>, el sistema convierte ese punto que avanza en unas líneas, como pelos, que pisan el suelo. Luego las convierto en geometría y les doy un pase de <strong>Vellum</strong> para que también sean blandas. Una vez funciona, sacar otra versión de las patas es solo cambiar el path y el ritmo con que lo recorre.',
          '<strong>The legs.</strong> Instead of building a rig and animating it by hand, I adapted a CGWiki procedural setup to my scene. I draw a <strong>path</strong> for the brain to walk along, the system extends it so there’s one per leg, and projects them onto the floor so they follow the steps and bumps. With <strong>VEX</strong>, the system turns that moving point into hair-like lines that step on the ground. Then I turn them into geometry and give them a <strong>Vellum</strong> pass so they’re soft too. Once it works, a new version of the legs is just a matter of changing the path and how fast it’s walked.'),
        t('<strong>El cerebro.</strong> No tiene animación propia: lo coloco sobre las patas en el primer frame y le pego la base con una <strong>attach constraint</strong>. Al simular, las patas lo arrastran por la escena mientras él tiembla y se bambolea como gelatina. Después lo uso como colisionador de la membrana de la entrada, una tela de Vellum con los cortes ya marcados que se abren cuando el cerebro empuja con suficiente fuerza.',
          '<strong>The brain.</strong> It has no animation of its own: I place it on the legs on the first frame and glue its base to them with an <strong>attach constraint</strong>. When simulated, the legs drag it through the scene while it wobbles like jelly. Then I use it as a collider for the membrane at the entrance, a Vellum cloth with pre-cut lines that tear open once the brain pushes hard enough.'),
        t('<strong>Derretirse.</strong> Fue el mayor reto. Por defecto, Vellum toma las propiedades del primer frame y las mantiene toda la simulación, así que no podía ablandar el cerebro al final. Entré en el propio solver y lo modifiqué para que la <strong>stiffness</strong> dependiera de una constraint que pudiera animar con keyframes, lo que se conoce como <strong>constraints dinámicas</strong>. Con eso controlaba lo elástico o blando que era el cerebro en cada plano, y en el último bajé la stiffness para que se desinflara y se chafara sobre el sofá.',
          '<strong>Melting.</strong> This was the biggest challenge. By default, Vellum takes the properties from the first frame and keeps them for the whole simulation, so I couldn’t soften the brain at the end. I went inside the solver and changed it so the <strong>stiffness</strong> depended on a constraint I could animate with keyframes, what’s known as <strong>dynamic constraints</strong>. That let me control how elastic or soft the brain was in each shot, and in the last one I dropped the stiffness so it deflated and collapsed into the couch.'),
        t('Todo lo que sale en la pantalla de la tele también es mío, y además es lo que ilumina la habitación. Lo enseño más abajo. El montaje final y el diseño de sonido los hice en Premiere.',
          'Everything on the TV screen is mine too, and it’s also what lights the room. I show it further down. I did the final edit and sound design in Premiere.'),
      ],
      gallery: {
        title: t('Del modelo al sistema de patas', 'From model to leg system'),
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
        [t('Personaje', 'Character'), t('Diseño, escultura en ZBrush, retopología en Maya y texturas en Substance.', 'Design, ZBrush sculpt, Maya retopology and Substance textures.')],
        [t('Escenario', 'Set'), t('Interior de la cabeza y tele de carne modelados en Maya y texturizados en Substance.', 'Head interior and flesh TV modeled in Maya and textured in Substance.')],
        [t('Patas', 'Legs'), t('Setup procedural adaptado de CGWiki: path proyectado sobre el suelo, líneas con VEX y pase de Vellum.', 'Procedural setup adapted from CGWiki: path projected onto the floor, VEX lines and a Vellum pass.')],
        [t('Cuerpo', 'Body'), t('Cerebro blando con Vellum, pegado a las patas con una attach constraint.', 'Softbody Vellum brain, glued to the legs with an attach constraint.')],
        [t('Membrana', 'Membrane'), t('Tela de Vellum con cortes marcados que se rompe cuando el cerebro la empuja.', 'Vellum cloth with pre-cut lines that tears when the brain pushes through.')],
        [t('Derretirse', 'Melt'), t('Solver de Vellum modificado para animar la stiffness con keyframes (constraints dinámicas).', 'Vellum solver modified to keyframe the stiffness (dynamic constraints).')],
        [t('Render', 'Render'), t('Iluminación y render en Maya con Arnold.', 'Lighting and rendering in Maya with Arnold.')],
        [t('Tele', 'TV'), t('Menús diseñados en Photoshop, animación ASCII y efecto CRT propios en After Effects.', 'Menus designed in Photoshop, my own ASCII animation and CRT effect in After Effects.')],
        [t('Montaje', 'Edit'), t('Edición y diseño de sonido del corto completo en Premiere.', 'Editing and sound design of the whole film in Premiere.')],
      ],
      process: [
        [t('El sistema de patas', 'The leg system'), t('En Houdini: el path, los puntos que lo recorren y las patas simuladas con Vellum.', 'In Houdini: the path, the points walking it and the Vellum-simulated legs.'), 'brainrot-legs'],
        [t('Caminando', 'Walking'), t('Flipbook del personaje recorriendo el túnel y entrando en la habitación.', 'Flipbook of the character walking down the tunnel and into the room.'), 'brainrot-walk'],
        [t('Derretirse', 'Melting'), t('Prueba de la simulación Vellum: la stiffness baja durante la simulación y el cerebro se chafa en el sofá.', 'Vellum sim test: the stiffness drops during the simulation and the brain collapses into the couch.'), 'brainrot-melt'],
      ],
      tv: {
        title: t('Lo que sale en la tele', 'What’s on the TV'),
        note: t('La tele es la mente del personaje: lo que ve en ella son los estímulos que le llegan a un cerebro. Todo lo que sale en pantalla lo hice yo en After Effects, con un efecto de tele de tubo propio que añade ruido, deformación, aberración cromática y glow.',
          'The TV is the character’s mind: what it watches are the stimuli that reach a brain. I made everything on screen in After Effects, with my own CRT effect that adds noise, warping, chromatic aberration and glow.'),
        groups: [
          { h: t('El look retro en ASCII', 'The retro ASCII look'), items: [
            ['brainrot-asciibrain', t('El cerebro en ASCII', 'The ASCII brain'), t('Hice en After Effects un efecto propio que pixela la imagen y cambia cada píxel por un carácter según su brillo: @ en las zonas claras, 0 en las oscuras, y X y 1 entre medias, con el color original encima. Aplicado al render del personaje, da este cerebro girando que abre el menú de la tele y luego se queda en una esquina.', 'I built my own After Effects effect that pixelates the image and swaps every pixel for a character based on its brightness: @ in the bright areas, 0 in the dark ones, X and 1 in between, with the original colour on top. Applied to the character render, it gives this spinning brain that opens the TV menu and then stays in a corner.'), '1100/858', 'side'],
            ['brainrot-boot', t('Encendido', 'Boot screen'), t('Lo primero que sale al encender la tele: un escáner de la cabeza en ASCII y una barra de carga.', 'The first thing on screen when the TV turns on: an ASCII head scan and a loading bar.'), '2048/858'],
            ['brainrot-menu', t('Menú retro', 'Retro menu'), t('La interfaz, diseñada en Photoshop como un ordenador antiguo y animada en After Effects.', 'The interface, designed in Photoshop like an old computer and animated in After Effects.'), '2048/858'],
            ['brainrot-scan', t('Del escáner al ASCII', 'From scan to ASCII'), t('El escáner del encendido sale del Visible Human Project: cortes muy finos de una cabeza real que, puestos uno detrás de otro, recorren su interior. De izquierda a derecha: las imágenes originales, el mismo vídeo sin fondo y cortado para que acabe en la cabeza, y el resultado con mi efecto ASCII.', 'The boot scan comes from the Visible Human Project: very thin slices of a real head that, played one after another, travel through its inside. Left to right: the original images, the same video with the background removed and cut to end at the head, and the result with my ASCII effect.'), '2048/858', 'wide'],
          ] },
          { h: t('El cerebro dentro de la tele', 'The brain inside the TV'),
            note: t('Para que el personaje se viera a sí mismo en lo que consume, lo metí dentro de dos vídeos: en uno de Bob Ross, el cuadro que pinta es el cerebro, y en un clip de Padre de Familia está sentado a la mesa. Partí de una imagen generada con IA, la retoqué en Photoshop y la integré y animé en After Effects. Estos vídeos son luego parte de lo que el cerebro ve en la tele, y también aparece en las portadas que le recomienda.',
              'So the character would see itself in what it consumes, I put it inside two videos: in a Bob Ross one, the painting he’s working on is the brain, and in a Family Guy clip it’s sitting at the table. I started from an AI-generated image, fixed it in Photoshop and integrated and animated it in After Effects. These videos then become part of what the brain watches on TV, and it also shows up in the thumbnails it gets recommended.'),
            items: [
            ['brainrot-bobross', '', '', '16/9'],
            ['brainrot-familyguy', '', '', '16/9'],
          ] },
          { h: t('Los estímulos', 'The stimuli'), items: [
            ['brainrot-dopamine', t('Estimulación rápida de dopamina', 'Fast dopamine stimulation'), t('Un mosaico de vídeos como los que nos llegan a todos: TikTok, videojuegos y series. Abajo, el nivel de dopamina que el personaje sube con el mando.', 'A wall of videos like the ones that reach all of us: TikTok, video games and TV shows. Below, the dopamine level the character turns up with the remote.'), '2048/858'],
            ['brainrot-dopamine-film', t('Así se ve en el corto', 'How it looks in the film'), t('Al llegar al máximo, la pantalla se superpone al cerebro justo antes de que se derrita.', 'At the maximum, the screen is laid over the brain just before it melts.'), '2048/858'],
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
const order = () => { const p = projects(); return [p[0], p[1], p[2], p[3], ramenCard(), p[4]]; };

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
<meta property="og:image" content="${a}img/${og || 'hero'}.jpg">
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
    ${l(home + '#trabajo', t('Trabajo', 'Work'), 'work')}
    ${l(home + '#sobre-mi', t('Sobre mí', 'About'), 'about')}
    ${l(home + '#contacto', t('Contacto', 'Contact'), 'contact')}
  </nav>
  <div class="nav-right">${socials('in-nav')}${lang}<a class="nav-cta" href="${home}#reel"><span class="dot"></span>${t('Ver reel', 'Watch reel')}</a></div>
  <div class="nav-mobile-right">${lang}<button class="menu-btn" aria-label="${t('Abrir menú', 'Open menu')}" aria-expanded="false" aria-controls="mobile-menu"><span></span></button></div>
</header>
<div class="mobile-menu" id="mobile-menu">
  <nav aria-label="${t('Móvil', 'Mobile')}">
    <a href="${home}#reel">Reel</a>
    <a href="${home}#trabajo">${t('Trabajo', 'Work')}</a>
    <a href="${home}#sobre-mi">${t('Sobre mí', 'About')}</a>
    <a href="${home}#contacto">${t('Contacto', 'Contact')}</a>
  </nav>
  <div>${socials('big')}<p class="mono ash" style="margin-top:16px">${SITE.email}</p></div>
</div>`;
}

function contact(depth) {
  const a = A(depth);
  return `<section class="contact" id="contacto" aria-labelledby="contact-title">
  <div class="contact-bg" aria-hidden="true">
    <video src="${a}media/liquid.mp4" poster="${a}img/liquid.jpg" autoplay muted loop playsinline preload="none"></video>
  </div>
  <div class="wrap">
    <p class="mono ash rv">${t('Contacto', 'Contact')}</p>
    <h2 id="contact-title" class="rv rv-d1">${t('Hablemos de tu próximo plano', 'Let’s talk about your next shot')}</h2>
    <p class="lead rv rv-d2">${t('Busco mi primer puesto como FX Artist en un estudio. Si tienes un plano con fuego, humo, agua o algo que tenga que romperse, escríbeme.',
      'I’m looking for my first FX Artist role in a studio. If you have a shot with fire, smoke, water or something that needs to break, get in touch.')}</p>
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
    <footer class="footer mono">
      <span>© <span data-year>2026</span> Martín Cid</span>
      <span>Barcelona</span>
      <a href="${R(depth)}legal.html">${t('Aviso legal y privacidad', 'Legal & privacy')}</a>
      <a href="#main">${t('Volver arriba ↑', 'Back to top ↑')}</a>
    </footer>
  </div>
</section>`;
}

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
    desc: t('Portfolio de Martín Cid, FX artist en Houdini: fuego, humo, agua y destrucción. Reel 2026, planos del máster de FX de Double Jump Academy y Lead FX de «Ramen for Two».',
      'Portfolio of Martín Cid, Houdini FX artist: fire, smoke, water and destruction. 2026 reel, shots from the Double Jump Academy FX Masters and Lead FX on “Ramen for Two”.') })}
<body>
<div class="loader" aria-hidden="true">
  <div class="loader-row"><span class="mono ash">Martín Cid · FX Reel 2026</span><span class="mono ash">${t('Cargando frames', 'Loading frames')}</span></div>
  <div class="loader-row"><span class="loader-frame">1001</span></div>
  <div class="loader-bar"><i></i></div>
</div>
${nav(d, '', 'index.html')}
<main id="main">

<section class="hero" aria-label="${t('Presentación', 'Intro')}">
  <div class="hero-media" aria-hidden="true">
    <video src="${a}media/hero-loop.mp4" poster="${a}img/hero.jpg" autoplay muted loop playsinline></video>
  </div>
  <div class="hero-inner">
    <div class="hero-meta">
      <p class="hero-role">${t('<strong>FX Artist</strong> y editor de vídeo. Fuego, humo, agua y destrucción hechos en Houdini.',
        '<strong>FX Artist</strong> and video editor. Fire, smoke, water and destruction made in Houdini.')}</p>
      <div class="hero-actions">
        <span class="magnet"><button class="btn btn-solid" data-open-reel>${t('Ver reel con sonido', 'Watch reel with sound')} <span class="arrow">${arrow}</span></button></span>
        <a class="btn" href="#trabajo">${t('Proyectos', 'Projects')}</a>
        ${socials('in-hero')}
      </div>
    </div>
    <h1 class="hero-name" data-split>Martín Cid</h1>
    <div class="hero-bottom mono">
      <span>Reel 2026 · 1:50</span>
      <span class="hide-sm">Houdini · Nuke · Maya · Premiere</span>
      <span class="scroll-cue">${t('Baja', 'Scroll')} <i></i></span>
    </div>
  </div>
</section>

<section class="reel-section" id="reel" aria-labelledby="reel-title">
  <div class="wrap reel-head">
    <h2 class="h-section rv" id="reel-title">Reel 2026</h2>
    <p class="mono ash rv rv-d1">UFO · The Batman · Ramen for Two · Snow Integration · Fire Rain</p>
  </div>
  <div class="reel-stage">
    <div class="player" data-player data-mode="preview" data-src="${a}media/reel.mp4" data-poster="${a}img/reel.jpg" data-label="${t('Ver con sonido', 'Play with sound')}" style="aspect-ratio:16/9"></div>
  </div>
</section>

<section class="statement" aria-label="${t('Qué hago', 'What I do')}">
  <div class="wrap statement-grid">
    <aside class="rv">
      <p class="mono ash">${t('Qué hago', 'What I do')}</p>
      <p>${t('Grado en Animación y VFX en La Salle y máster de FX en Double Jump Academy.', 'Degree in Animation and VFX at La Salle, FX Masters at Double Jump Academy.')}</p>
    </aside>
    <p class="big" data-words>${t('Hago que el fuego, el humo, el agua y la destrucción se comporten como en la vida real, o como pida la historia. Simulo en Houdini, ilumino y llevo cada plano hasta el composite final en Nuke.',
      'I make fire, smoke, water and destruction behave the way they do in real life, or the way the story needs them to. I simulate in Houdini, light, and take every shot through to the final composite in Nuke.')}</p>
  </div>
</section>

<section class="work" id="trabajo" aria-labelledby="work-title">
  <div class="wrap">
    <div class="work-head">
      <h2 class="h-section rv" id="work-title">${t('Trabajo', 'Work')}</h2>
      <p class="rv rv-d1">${t('Cada proyecto tiene su página con el plano final con sonido, cómo lo hice y los flipbooks del proceso.',
        'Each project has its own page with the final shot with sound, how I made it and the process flipbooks.')}</p>
    </div>
    <ul class="work-list">
      ${ALL.map((p, i) => workRow(p, i, d)).join('\n      ')}
    </ul>
  </div>
  <div class="hover-preview" aria-hidden="true">
    ${ALL.map(p => `<video data-key="${p.key}" src="${a}media/${p.key}-preview.mp4" muted loop playsinline preload="none"></video>`).join('')}
  </div>
</section>

<section class="skills" aria-labelledby="skills-title">
  <div class="wrap">
    <div class="work-head">
      <h2 class="h-section rv" id="skills-title">${t('Lo que simulo', 'What I simulate')}</h2>
      <p class="rv rv-d1">${t('Las disciplinas de Houdini con las que trabajo, y dónde puedes verlas.', 'The Houdini disciplines I work with, and where you can see them.')}</p>
    </div>
    <div class="skills-grid">
      ${[
        ['Pyro', t('Fuego, humo y explosiones. Desde un incendio realista hasta fuego estilizado con aspecto de acuarela.', 'Fire, smoke and explosions. From a realistic house fire to stylized, watercolor-looking flames.'), [['Fire Rain', 'fire-rain'], ['Ramen for Two', 'ramen-for-two'], ['The Batman', 'the-batman']]],
        ['Flip', t('Líquidos: agua que reacciona a un personaje, espuma o una olla que se desborda.', 'Liquids: water reacting to a character, foam, a pot boiling over.'), [['The Batman', 'the-batman'], ['Ramen for Two', 'ramen-for-two']]],
        ['RBD', t('Destrucción por materiales, con constraints y fuerzas para dirigir cómo se rompe cada pieza.', 'Material-based destruction, with constraints and forces to direct how every piece breaks.'), [['UFO', 'ufo']]],
        ['POP', t('Sistemas de partículas: nieve, chispas, burbujas, tornados y ondas de choque.', 'Particle systems: snow, sparks, bubbles, tornadoes and shockwaves.'), [['Snow Integration', 'snow-integration'], ['UFO', 'ufo']]],
        ['Vellum', t('Tela y softbodies: la capa de Batman o los fideos de un cuenco de ramen.', 'Cloth and softbodies: Batman’s cape or the noodles in a bowl of ramen.'), [['The Batman', 'the-batman'], ['Ramen for Two', 'ramen-for-two'], ['Brain Rot', 'brain-rot']]],
        [t('Comp y edición', 'Comp & editing'), t('Comp en Nuke para cerrar mis planos. Edición y sonido en Premiere, After Effects y DaVinci Resolve.', 'Comp in Nuke to finish my shots. Editing and sound in Premiere, After Effects and DaVinci Resolve.'), [['Reel 2026', '#reel'], ['Brain Rot', 'brain-rot']]],
      ].map(([h, tx, w], i) => `<article class="spot rv${i % 3 ? ' rv-d' + (i % 3) : ''}">
        <div><h3>${h}</h3><p>${tx}</p></div>
        <div class="where">${w.map(([n, s]) => `<a href="${s.startsWith('#') ? s : r + 'proyectos/' + s + '.html'}">${n}</a>`).join('')}</div>
      </article>`).join('\n      ')}
    </div>
    <div class="tools rv">
      ${['Houdini', 'VEX', 'Karma', 'Solaris', 'Nuke', 'Maya', 'Arnold', 'Blender', 'Unreal Engine', 'Substance Painter', 'Marvelous Designer', 'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Photoshop'].map(x => `<span class="tool">${x}</span>`).join('')}
    </div>
  </div>
</section>

<section class="about" id="sobre-mi" aria-labelledby="about-title">
  <div class="wrap about-grid">
    <div>
      <h2 class="h-section rv" id="about-title">${t('Sobre mí', 'About')}</h2>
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

${contact(d)}
</main>
${reelModal(d)}
${scripts(d)}`;
}

/* ------------------------------------------------------------------ */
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
    <p class="crumbs mono"><a href="${r}index.html#trabajo">${t('Trabajo', 'Work')}</a><span>/</span><span>${p.title}</span></p>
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
    <div class="work-head"><h2 class="rv" id="gal-title">${p.gallery.title}</h2></div>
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
${contact(d)}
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
    ['00:00', 0, t('Bajo el agua', 'Underwater'), t('Burbujas estilizadas: una simulación de humo con Pyro que arrastra partículas advectadas.', 'Stylized bubbles: a Pyro smoke sim driving advected particles.')],
    ['00:10', 10, t('El fogón', 'The stove'), t('Llama de gas estilizada. Todas las simulaciones, el lookdev y el pipeline de comp.', 'Stylized gas flame. All simulations, lookdev and comp pipeline.')],
    ['00:18', 18, t('La olla', 'The pot'), t('Pyro estilizado, espuma con Flip, agua que se desborda con Flip y burbujas procedurales.', 'Stylized Pyro, FLIP foam, FLIP water boiling over and procedural bubbles.')],
    ['00:21', 21, t('La sartén', 'The pan'), t('Llamarada estilizada con Pyro al prender la sartén.', 'Stylized Pyro flare-up as the pan catches fire.')],
    ['00:24', 24, t('El incendio', 'The fire'), t('Fuego con aspecto de acuarela que llena el plano. Simulaciones, lookdev y comp.', 'Watercolor-style fire filling the frame. Simulations, lookdev and comp.')],
    ['00:45', 45, t('El cuenco', 'The bowl'), t('Llama de vela y vapor con Pyro; fideos con Vellum softbody y caldo con fluidos.', 'Pyro candle flame and steam; Vellum softbody noodles and fluid broth.')],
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
    <p class="crumbs mono"><a href="${R(d)}index.html#trabajo">${t('Trabajo', 'Work')}</a><span>/</span><span>Ramen for Two</span></p>
    <h1 class="p-title" data-split>Ramen for Two</h1>
    <div class="p-sub">
      <p class="lede rv">${t('Un corto de animación estilizado sobre una pareja, una cocina y un fuego que se come la escena. Fue mi proyecto de final de carrera, y yo me encargué de los efectos.',
        'A stylized animated short about a couple, a kitchen and a fire that takes over the scene. It was my graduation project, and I was in charge of the effects.')}</p>
      <div class="rv rv-d1">${specsBlock([[t('Contexto', 'Context'), t('Proyecto final de grado · La Salle URL · Brooder Lab', 'Graduation film · La Salle URL · Brooder Lab')], [t('Año', 'Year'), '2024 – 2025'], [t('Mi papel', 'My role'), 'Lead FX Artist'], ['Software', 'Houdini · Maya · Nuke']])}</div>
    </div>
  </div>
</section>

<section class="p-main" id="trailer" aria-label="${t('Tráiler', 'Trailer')}">
  <div class="wrap">
    <div class="player rv" data-player data-mode="preview" data-label="${t('Ver tráiler', 'Watch trailer')}" data-src="${a}media/ramen-trailer.mp4" data-poster="${a}img/ramen-trailer.jpg" style="--ar:1920/816"></div>
    <div class="caption mono"><span>${t('Tráiler oficial', 'Official trailer')} · 0:41</span><span>Brooder Lab · La Salle</span></div>
  </div>
</section>

<section class="p-block" aria-labelledby="role-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="role-title">${t('Mi papel', 'My role')}</h2><p class="kicker rv rv-d1">${t('Lead FX Artist en un equipo de diez personas y varios colaboradores.', 'Lead FX Artist in a team of ten plus several collaborators.')}</p></div>
    <div class="prose">
      <p class="rv">${t('Era nuestro proyecto final de carrera y tuve la oportunidad de ser el <strong>Lead FX Artist</strong>. Desarrollé el <strong>look de los efectos</strong> en Houdini, Maya y Nuke, monté el pipeline de FX, lideré y revisé los planos del resto del equipo e <strong>hice yo la mayoría</strong>.',
        'It was our final university project and I had the chance to be the <strong>Lead FX Artist</strong>. I developed the <strong>look of the FX</strong> in Houdini, Maya and Nuke, set up the FX pipeline, led and reviewed the rest of the team’s shots and <strong>delivered most of them myself</strong>.')}</p>
      <p class="rv">${t('El corto tiene un acabado pictórico, así que el fuego no podía ser realista: tenía que parecer pintado. Buena parte del trabajo fue encontrar ese <strong>Pyro estilizado tipo acuarela</strong> y hacer que funcionara igual en todos los planos.',
        'The film has a painterly finish, so the fire couldn’t be realistic: it had to look painted. A big part of the job was finding that <strong>watercolor-style Pyro</strong> and making it hold up across every shot.')}</p>
      <p class="rv">${t('Además de los FX, hice parte del modelado, el texturizado, el comp, la edición y el sonido.', 'Besides FX, I also did modeling, texturing, comp, editing and sound.')}</p>
      <ul class="did">
        <li class="rv"><span class="t">Pyro</span><p>${t('Fuego estilizado a pequeña y gran escala, llamas de gas, vela y vapor.', 'Small and large-scale stylized fire, gas flames, candle and steam.')}</p></li>
        <li class="rv"><span class="t">Flip</span><p>${t('Espuma y agua desbordándose en la olla, a pequeña escala.', 'Small-scale foam and water boiling over in the pot.')}</p></li>
        <li class="rv"><span class="t">Vellum</span><p>${t('Fideos como softbody dentro del cuenco de ramen.', 'Softbody noodles inside the ramen bowl.')}</p></li>
        <li class="rv"><span class="t">POP</span><p>${t('Burbujas advectadas por una simulación de humo bajo el agua.', 'Bubbles advected by an underwater smoke simulation.')}</p></li>
        <li class="rv"><span class="t">Lead</span><p>${t('Look de los FX, pipeline y revisión de los planos del equipo.', 'FX look, pipeline and reviewing the team’s shots.')}</p></li>
      </ul>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="fx-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="fx-title">${t('Mis planos de FX', 'My FX shots')}</h2><p class="rv rv-d1 ash">${t('Reel con todos los efectos que hice para el corto, con sus breakdowns. Elige un plano para saltar a él.', 'Reel with all the effects I made for the film, with breakdowns. Pick a shot to jump to it.')}</p></div>
    <div class="player rv" id="ramen-reel" data-player data-mode="preview" data-label="${t('Ver con sonido', 'Play with sound')}" data-src="${a}media/ramen-fxreel.mp4" data-poster="${a}img/ramen-fxreel.jpg" style="aspect-ratio:16/9"></div>
    <ul class="shots">
      ${shots.map(([tc, s, b, de]) => `<li class="rv"><span class="tc">${tc}</span><b>${b}</b><p>${de}</p><button data-seek="${s}" data-target="ramen-reel">${t('Ir al plano →', 'Jump to shot →')}</button></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<section class="p-block" aria-labelledby="seq-title">
  <div class="wrap">
    <div class="work-head"><h2 class="rv" id="seq-title">${t('En el corto', 'In the film')}</h2><p class="rv rv-d1 ash">${t('Así se ven los efectos dentro del montaje final, con su música y sonido.', 'How the effects look in the final cut, with music and sound.')}</p></div>
    <div class="clips">
      <div class="clip wide rv">
        <div class="player" data-player data-mode="ambient" data-src="${a}media/ramen-fire.mp4" data-poster="${a}img/ramen.jpg" style="--ar:1920/804"></div>
        <h3>${t('La secuencia del incendio', 'The fire sequence')}</h3>
        <p>${t('Del fuego en la sartén a la habitación en llamas: el momento en el que el fuego pasa de ser un efecto a contar la historia.', 'From the pan fire to the room in flames: the moment the fire stops being an effect and starts telling the story.')}</p>
      </div>
      <div class="clip side rv">
        <div class="player" data-player data-mode="preview" data-label="${t('Ver anuncio', 'Watch spot')}" data-src="${a}media/ramen-forque.mp4" data-poster="${a}img/ramen-forque.jpg" style="--ar:4/3"></div>
        <div>
          <h3>${t('Anuncio de festivales', 'Festival spot')}</h3>
          <p>${t('La pieza que hicimos para los Premios Forqué, con los laureles del recorrido del corto.', 'The spot we made for the Forqué Awards, with the laurels from the film’s festival run.')}</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="p-block" aria-labelledby="look-title">
  <div class="wrap p-block-grid">
    <div><h2 class="rv" id="look-title">${t('Look del fuego', 'Fire look')}</h2><p class="kicker rv rv-d1">${t('Lookdev en Houdini', 'Lookdev in Houdini')}</p></div>
    <div class="prose">
      <p class="rv">${t('Antes de simular ningún plano hice pruebas para encontrar un fuego que pareciera pintado: formas más simples, bordes marcados y una paleta cálida que encajara con el resto del corto. Compáralo con el fuego de la secuencia de arriba.',
        'Before simulating any shot I ran tests to find a fire that looked painted: simpler shapes, defined edges and a warm palette that matched the rest of the film. Compare it with the fire in the sequence above.')}</p>
    </div>
  </div>
  <div class="wrap" style="margin-top:32px">
    <div class="player rv" data-player data-mode="ambient" data-sound="none" data-src="${a}media/process/ramen-fire-lookdev.mp4" data-poster="${a}media/process/ramen-fire-lookdev.jpg" style="aspect-ratio:16/9"></div>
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
${contact(d)}
</main>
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
    sec('Cookies', ['Esta web <strong>no usa cookies</strong>, ni propias ni de terceros, así que no necesita un banner de consentimiento.',
      'Solo guarda en tu navegador, mientras la pestaña está abierta, una marca técnica (sessionStorage) para no repetir la animación de carga cada vez que cambias de página. Se borra al cerrar la pestaña y no sirve para seguirte.',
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
    sec('Cookies', ['This site <strong>does not use cookies</strong>, first-party or third-party, so it doesn’t need a consent banner.',
      'While the tab is open, it only stores a technical flag in your browser (sessionStorage) so the loading animation doesn’t repeat every time you change page. It is deleted when you close the tab and cannot be used to track you.',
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
${contact(d)}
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
  writeFileSync(`${base}legal.html`, legalPage());
}
console.log('ok: es + en');
