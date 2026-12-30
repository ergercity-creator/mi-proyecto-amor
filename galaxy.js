import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/* ================== PERSONALIZA AQUÍ ================== */
const CONFIG = {
  titulo: 'TE AMO',
  frases: [
    'MI AMOR',
    'TE AMO',
    'ERES MI TODO',
    'INFINITO ∞',
    'AMOR ETERNO',
    'AMOR DE MI VIDA',
    'MI TODO',
    'SIEMPRE TÚ',
    'MI CORAZÓN ES TUYO',
    'POR SIEMPRE JUNTOS',
    'ERES MI UNIVERSO',
    'TE AMO INFINITO',
    'Contigo, hasta lo normal es bonito.',
    'Eres mi lugar favorito.',
    'Te elegiría otra vez, sin pensarlo.',
    'Mi día mejora cuando apareces.',
    'Eres la costumbre que no quiero perder.',
    'Eres mi mejor casualidad.',
    'Cuanto más te veo, más te quiero ver.',
    'No te quiero para mí, te quiero conmigo.',
    'Mi felicidad empieza con tu sonrisa.',
    'Tus abrazos son mi refugio favorito.',
    'Contigo, hasta el lunes se siente como viernes.',
    'Me encantas, así de simple.',
    'Qué suerte la mía de coincidir contigo.',
    'Contigo todo fluye mejor.',
    'Me haces muy bien.',
    'Siempre eres mi mejor plan.'
  ],
  colorTexto: '#ff2d6f',
  colorNucleoTexto: '#ffc2d4',

  // 15 imágenes: 1.png ... 15.png
  imagenes: Array.from({ length: 15 }, (_, i) => `assets/${i + 1}.png`),
  copiasImagenes: 50,
  opacidadImagenes: 0.8,

  // 5 cartas (1 imagen = 3 opciones fijas por carta)
  cartas: [
    {
      titulo: 'Carta 1 de 5',
      texto: `Amor mío:

A veces pienso que la vida es un conjunto de coincidencias mágicas y la más hermosa de todas fue encontrarte. Contigo descubrí que el amor no es sólo un sentimiento, sino también un refugio, un lugar seguro donde todo tiene sentido. Me haces sentir en paz, como si el mundo entero se detuviera cuando estoy a tu lado.

Lo que más me gusta de ti es tu manera de estar presente, incluso en las cosas más pequeñas. Un mensaje, una mirada, un gesto tuyo basta para recordarme que tengo a alguien maravilloso compartiendo este camino conmigo. Nunca pensé que alguien pudiera alegrar tanto mis días sólo con existir.

Quiero que sepas que eres una de las razones más grandes de mi felicidad. Te valoro, te admiro y, sobre todo, te amo con la certeza de que nuestro amor es verdadero. Gracias por ser esa persona que me inspira a ser mejor y que me enseña cada día que el amor se construye con paciencia, ternura y respeto.`
    },
    {
      titulo: 'Carta 2 de 5',
      texto: `Amor mío:

Hoy me detuve un momento a pensar en todo lo que hemos vivido, en los días buenos, en los que nos reímos hasta que nos duele la panza y también en los días grises, esos en los que parecía que el mundo se hacía demasiado pesado. Y en todos ellos siempre encuentro algo en común: tú.

Tu presencia ha sido mi constante, mi refugio y mi alegría. Quiero que sepas cuánto valoro tenerte en mi vida y cómo cada instante contigo se convierte en un recuerdo que atesoro en el corazón.

Estar a tu lado me ha enseñado que el amor verdadero no se trata sólo de grandes gestos, sino de pequeños detalles que construyen un mundo entero. Es ese café que compartimos por la mañana, la forma en que me escuchas cuando tengo mil cosas en la cabeza o cómo me abrazas cuando las palabras no alcanzan. Todo eso, tan sencillo y tan grande a la vez, es lo que me hace sentir que contigo he encontrado mi lugar en el mundo.

A veces me pregunto qué hice para merecerte y, aunque no encuentro una respuesta clara, no dejo de agradecer a la vida por haberte puesto en mi camino. Tu manera de ver el mundo, siempre con esperanza, siempre con bondad, me inspira a ser mejor cada día. Me enseñas con tu ejemplo a ser paciente, a valorar lo que realmente importa y a no perderme en lo que no tiene sentido.

Quiero que sepas que en ti encuentro paz, pero también emoción. Que contigo los días tranquilos se vuelven hermosos y las aventuras inesperadas se sienten más intensas. Que no importa dónde estemos, si estamos juntos, ya tengo todo lo que necesito.

Gracias, mi vida, por cada sonrisa, por cada palabra de aliento, por cada instante compartido. Gracias por hacer que cada día tenga sentido y por recordarme que lo más valioso no se compra ni se busca: se encuentra en una mirada, en un abrazo, en un “aquí estoy” sincero.

Hoy, mientras escribo estas palabras, solo puedo decirte una vez más cuánto te amo. Porque lo que siento por ti no cabe en una frase corta ni en un gesto pequeño. Es un amor que me llena, que me transforma y que quiero seguir compartiendo contigo, día tras día, en cada paso de este camino que hemos decidido recorrer juntos.

Con todo mi amor,
Siempre tuyo(a).`
    },
    {
      titulo: 'Carta 3 de 5',
      texto: `Mi vida:

Cuando pienso en todo lo que hemos compartido no puedo evitar sonreír. Estar contigo me ha mostrado que la verdadera felicidad no se busca en cosas lejanas, sino en alguien que te entiende, te apoya y te hace sentir amado/a.

Me encanta cómo transformas lo cotidiano en algo especial. Una charla contigo, una salida sencilla o simplemente tu compañía me hacen sentir que no necesito nada más. Eres ese regalo inesperado que llegó a cambiarlo todo.

Quiero que sepas que mi amor por ti crece cada día. No importa lo que pase, siempre tendrás en mí a alguien que cree en nosotros, en lo que construimos y en lo que aún está por venir. Gracias por ser mi razón para sonreír y mi refugio en las tormentas.

Siempre contigo.`
    },
    {
      titulo: 'Carta 4 de 5',
      texto: `Hoy desperté pensando en lo afortunado/a que soy de tenerte en mi vida. No necesito una fecha especial para recordarte que eres mi refugio, mi cómplice y mi persona favorita. Gracias por hacer que hasta lo más simple se sienta bonito.`
    },
    {
      titulo: 'Carta 5 de 5',
      texto: `Me tardé un poquito, pero acá te dejo tu flor amarilla, porque no podía no darte este detalle.

Estoy muy feliz de tenerte nuevamente conmigo y de que las cosas no hayan cambiado pese a todos los giros de nuestra historia. Mi corazón sigue latiendo igual que la primera vez que me di cuenta de que estaba perdidamente enamorado de vos.

Tu compañía es de los mejores regalos que me dio la vida. No hay nadie que me haga sentir tan cómodo como vos y que me dé la paz que necesito para saber que mi lugar siempre va a ser a tu lado.

Te amo mucho, muchísimo, muuuuuuuchísimo, como las vaquitas.`
    }
  ]
};
/* ====================================================== */

// ---------- Música de fondo ----------
const musica = document.getElementById('musicaFondo');
if (musica) {
  musica.volume = 0.6;
  const intentarReproducir = () => {
    musica.play().catch(() => {});
  };
  intentarReproducir();

  const desbloquearAudio = () => {
    if (musica.paused) intentarReproducir();
    window.removeEventListener('pointerdown', desbloquearAudio);
    window.removeEventListener('touchstart', desbloquearAudio);
    window.removeEventListener('keydown', desbloquearAudio);
  };
  window.addEventListener('pointerdown', desbloquearAudio, { once: true });
  window.addEventListener('touchstart', desbloquearAudio, { once: true });
  window.addEventListener('keydown', desbloquearAudio, { once: true });
}

const esMovil = matchMedia('(max-width: 768px)').matches;
const Q = esMovil ? 0.55 : 1;

// ---------- Renderer, escena, cámara ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color('#000000');

const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 600);
function encuadrar() {
  const vertical = innerWidth / innerHeight < 1;
  camera.position.set(0, vertical ? 17 : 10, vertical ? 60 : 30);
}
encuadrar();

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 8, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.enablePan = false;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.5;
controls.minDistance = 14;
controls.maxDistance = 90;
controls.maxPolarAngle = Math.PI * 0.49;

// ---------- Post-procesado: Bloom SELECTIVO ----------
const BLOOM_LAYER = 0;
const CLEAR_LAYER = 1;

const bloomComposer = new EffectComposer(renderer);
bloomComposer.renderToScreen = false;
bloomComposer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(innerWidth, innerHeight),
  0.75,
  0.4,
  0.18
);
bloomComposer.addPass(bloomPass);

const mixPass = new ShaderPass(
  new THREE.ShaderMaterial({
    uniforms: {
      baseTexture: { value: null },
      bloomTexture: { value: bloomComposer.renderTarget2.texture }
    },
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D baseTexture;
      uniform sampler2D bloomTexture;
      varying vec2 vUv;
      void main() {
        vec4 base = texture2D(baseTexture, vUv);
        vec4 bloom = texture2D(bloomTexture, vUv);
        gl_FragColor = base + bloom;
      }
    `
  }),
  'baseTexture'
);
mixPass.needsSwap = true;

const finalComposer = new EffectComposer(renderer);
finalComposer.addPass(new RenderPass(scene, camera));
finalComposer.addPass(mixPass);
finalComposer.addPass(new OutputPass());

// ---------- Uniforms compartidos ----------
const U = {
  uTime: { value: 0 },
  uPR: { value: renderer.getPixelRatio() },
  uScale: { value: 60 * innerHeight / 900 },
};

// ---------- Shaders de partículas ----------
const fragPuntos = /* glsl */`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = pow(1.0 - d * 2.0, 1.6);
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;

const vertOrbita = /* glsl */`
  uniform float uTime, uPR, uScale;
  attribute vec3 aColor;
  attribute float aSize, aRand, aSpeed, aTwinkle;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float a = uTime * aSpeed;
    float c = cos(a), s = sin(a);
    p.xz = mat2(c, -s, s, c) * p.xz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 1.0 - aTwinkle + aTwinkle * (0.5 + 0.5 * sin(uTime * 2.5 + aRand * 60.0));
    gl_PointSize = aSize * uPR * uScale / -mv.z;
    vColor = aColor;
    vAlpha = tw;
  }
`;

const vertCorazon = /* glsl */`
  uniform float uTime, uPR, uScale, uProgress;
  attribute vec3 aStart, aColor;
  attribute float aSize, aRand;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 s = aStart;
    s.y = mod(s.y + uTime * (2.0 + aRand * 3.0), 9.0) - 8.2;

    float t1 = uTime * 2.3;
    float beat = pow(abs(sin(t1)), 14.0) * 0.07 + pow(abs(sin(t1 + 0.45)), 14.0) * 0.04;
    vec3 h = position * (1.0 + beat);
    h += 0.035 * vec3(sin(uTime * 1.3 + aRand * 40.0),
                      cos(uTime * 1.7 + aRand * 70.0),
                      sin(uTime * 1.1 + aRand * 90.0));

    float k = clamp((uProgress - aRand * 0.45) / 0.55, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    vec3 p = mix(s, h, k);
    float mid = sin(k * 3.14159);
    float ang = aRand * 6.2831 + uTime * 1.5;
    p.x += cos(ang) * mid * 1.6;
    p.z += sin(ang) * mid * 1.6;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPR * uScale / -mv.z * (1.0 + beat * 2.5);
    vColor = aColor * (1.0 + beat * 2.0);
    vAlpha = mix(0.55, 1.0, k);
  }
`;

function materialPuntos(vertexShader, extraUniforms = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...U, ...extraUniforms },
    vertexShader,
    fragmentShader: fragPuntos,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function geometriaOrbita(n, generar) {
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  const size = new Float32Array(n), rand = new Float32Array(n);
  const speed = new Float32Array(n), tw = new Float32Array(n);
  const c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const d = generar(i, c);
    pos.set(d.p, i * 3);
    col.set([c.r, c.g, c.b], i * 3);
    size[i] = d.size; rand[i] = Math.random();
    speed[i] = d.speed || 0; tw[i] = d.twinkle || 0;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
  g.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
  g.setAttribute('aTwinkle', new THREE.BufferAttribute(tw, 1));
  return g;
}

const rnd = (a, b) => a + Math.random() * (b - a);
const signo = () => (Math.random() < 0.5 ? -1 : 1);

// ---------- Agujero negro ----------
const agujero = new THREE.Mesh(
  new THREE.SphereGeometry(1.4, 64, 64),
  new THREE.MeshBasicMaterial({ color: 0x000000 })
);
scene.add(agujero);

function texturaRadial(stops, tam = 256) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = tam;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(tam / 2, tam / 2, 0, tam / 2, tam / 2, tam / 2);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, tam, tam);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const halo = new THREE.Sprite(new THREE.SpriteMaterial({
  map: texturaRadial([
    [0.0, 'rgba(0,0,0,0)'], [0.29, 'rgba(0,0,0,0)'],
    [0.315, 'rgba(255,200,215,.85)'], [0.36, 'rgba(255,50,100,.45)'],
    [0.5, 'rgba(220,10,60,.12)'], [0.75, 'rgba(150,0,40,.03)'], [1, 'rgba(0,0,0,0)'],
  ]),
  blending: THREE.AdditiveBlending, depthWrite: false, transparent: true,
}));
halo.scale.set(9, 9, 1);
halo.renderOrder = 1;
scene.add(halo);

const resplandor = new THREE.Mesh(
  new THREE.PlaneGeometry(16, 16),
  new THREE.MeshBasicMaterial({
    map: texturaRadial([
      [0, 'rgba(255,120,160,.9)'], [0.12, 'rgba(255,40,90,.55)'],
      [0.35, 'rgba(180,0,40,.18)'], [1, 'rgba(0,0,0,0)'],
    ]),
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.22,
  })
);
resplandor.rotation.x = -Math.PI / 2;
resplandor.position.y = -0.05;
scene.add(resplandor);

// ---------- Galaxia en espiral ----------
const cInterior = new THREE.Color('#ffe6ee');
const cMedio = new THREE.Color('#ff2a5c');
const cExterior = new THREE.Color('#3d0012');
const BRAZOS = 3;
const galaxia = new THREE.Points(
  geometriaOrbita(Math.floor(45000 * Q), (i, c) => {
    const r = 1.7 + Math.pow(Math.random(), 1.5) * 17;
    const ang = (i % BRAZOS) / BRAZOS * Math.PI * 2 + r * 0.45;
    const disp = 0.38 * r * 0.35;
    const x = Math.cos(ang) * r + Math.pow(Math.random(), 3) * signo() * disp;
    const z = Math.sin(ang) * r + Math.pow(Math.random(), 3) * signo() * disp;
    const y = Math.pow(Math.random(), 3) * signo() * 0.25;
    const t = (r - 1.7) / 17;
    if (t < 0.2) c.copy(cInterior).lerp(cMedio, t / 0.2);
    else c.copy(cMedio).lerp(cExterior, (t - 0.2) / 0.8);
    c.multiplyScalar(rnd(0.25, 0.6));
    return { p: [x, y, z], size: rnd(0.5, 1.2) * (1.3 - t * 0.6), twinkle: 0.3 };
  }),
  materialPuntos(vertOrbita)
);
scene.add(galaxia);

// ---------- Disco de acreción ----------
const disco = new THREE.Points(
  geometriaOrbita(Math.floor(7000 * Q), (i, c) => {
    const r = 1.5 + Math.pow(Math.random(), 2) * 3.2;
    const a = Math.random() * Math.PI * 2;
    const t = (r - 1.5) / 3.2;
    c.set('#fff2f6').lerp(new THREE.Color('#ff3366'), Math.min(1, t * 1.6)).multiplyScalar(rnd(0.15, 0.45));
    return {
      p: [Math.cos(a) * r, (Math.random() - 0.5) * 0.08, Math.sin(a) * r],
      size: rnd(0.5, 1.1), speed: 2.2 / Math.pow(r, 1.5),
    };
  }),
  materialPuntos(vertOrbita)
);
scene.add(disco);

// ---------- Polvo del suelo ----------
const polvo = new THREE.Points(
  geometriaOrbita(Math.floor(12000 * Q), (i, c) => {
    const r = Math.sqrt(rnd(14 * 14, 55 * 55));
    const a = Math.random() * Math.PI * 2;
    c.setRGB(0.5, 0.03, 0.08).multiplyScalar(rnd(0.2, 0.8));
    return { p: [Math.cos(a) * r, rnd(-0.4, 0.1), Math.sin(a) * r], size: rnd(0.5, 1.0), speed: 0.015, twinkle: 0.6 };
  }),
  materialPuntos(vertOrbita)
);
scene.add(polvo);

// ---------- Estrellas ----------
const estrellas = new THREE.Points(
  geometriaOrbita(Math.floor(2500 * Q), (i, c) => {
    const v = new THREE.Vector3().randomDirection().multiplyScalar(rnd(140, 220));
    c.set(Math.random() < 0.7 ? '#ffffff' : '#ff8fb0').multiplyScalar(rnd(0.3, 0.9));
    return { p: [v.x, Math.abs(v.y) * 0.9 - 20, v.z], size: rnd(4, 9), twinkle: 0.8 };
  }),
  materialPuntos(vertOrbita)
);
scene.add(estrellas);

// ---------- Corazón de partículas ----------
const corazon = new THREE.Group();
const HEART_Y = 8.4;
corazon.position.set(0, HEART_Y, 0);
scene.add(corazon);

const uProgress = { value: 0 };
{
  const n = Math.floor(22000 * Q);
  const target = new Float32Array(n * 3), start = new Float32Array(n * 3);
  const col = new Float32Array(n * 3), size = new Float32Array(n), rand = new Float32Array(n);
  const S = 0.24;
  const poli = [];
  for (let k = 0; k < 400; k++) {
    const t = (k / 400) * Math.PI * 2;
    poli.push([
      16 * Math.pow(Math.sin(t), 3),
      13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    ]);
  }
  const largos = [];
  let total = 0;
  for (let k = 0; k < poli.length; k++) {
    const [x1, y1] = poli[k], [x2, y2] = poli[(k + 1) % poli.length];
    total += Math.hypot(x2 - x1, y2 - y1);
    largos.push(total);
  }
  const dentro = (x, y) => {
    let c = false;
    for (let k = 0, j = poli.length - 1; k < poli.length; j = k++) {
      const [xi, yi] = poli[k], [xj, yj] = poli[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  };
  const puntoBorde = () => {
    const d = Math.random() * total;
    let k = largos.findIndex(l => l >= d);
    if (k === -1) k = poli.length - 1;
    const [x1, y1] = poli[k], [x2, y2] = poli[(k + 1) % poli.length];
    const f = Math.random();
    return [x1 + (x2 - x1) * f, y1 + (y2 - y1) * f];
  };
  for (let i = 0; i < n; i++) {
    const borde = Math.random() < 0.3;
    let hx, hy;
    if (borde) {
      [hx, hy] = puntoBorde();
      hx += (Math.random() - 0.5) * 0.35;
      hy += (Math.random() - 0.5) * 0.35;
    } else {
      do { hx = rnd(-17, 17); hy = rnd(-17, 13); } while (!dentro(hx, hy));
    }
    const r = Math.min(1, Math.hypot(hx / 16, (hy + 2) / 15));
    target[i * 3] = hx * S;
    target[i * 3 + 1] = (hy + 2) * S;
    target[i * 3 + 2] = (Math.random() - 0.5) * (borde ? 0.25 : 1.3) * (1.15 - r * 0.6);

    const a = Math.random() * Math.PI * 2, rr = Math.pow(Math.random(), 2) * 0.35;
    start[i * 3] = Math.cos(a) * rr;
    start[i * 3 + 1] = Math.random() * 9;
    start[i * 3 + 2] = Math.sin(a) * rr;

    if (borde) {
      const b = rnd(0.5, 0.8);
      col[i * 3] = b;
      col[i * 3 + 1] = rnd(0.02, 0.08);
      col[i * 3 + 2] = rnd(0.06, 0.12);
    } else {
      const b = rnd(0.3, 0.75);
      col[i * 3] = b;
      col[i * 3 + 1] = 0.01 * b;
      col[i * 3 + 2] = 0.06 * b;
    }
    size[i] = borde ? rnd(0.8, 1.2) : rnd(0.45, 0.9);
    rand[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(target, 3));
  g.setAttribute('aStart', new THREE.BufferAttribute(start, 3));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
  const pts = new THREE.Points(g, materialPuntos(vertCorazon, { uProgress }));
  pts.frustumCulled = false;
  corazon.add(pts);
}

// ---------- Texturas de texto ----------
try {
  await Promise.race([
    document.fonts.load('bold 72px "Share Tech Mono"'),
    new Promise(r => setTimeout(r, 1500)),
  ]);
} catch (e) { /* sin fuente */ }

function spriteDeCanvas(cv, alto, aditivo = false) {
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({
    map: tex, transparent: true, depthWrite: false,
    blending: aditivo ? THREE.AdditiveBlending : THREE.NormalBlending,
  }));
  s.scale.set(alto * cv.width / cv.height, alto, 1);
  return s;
}

function dibujarCorazon(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.77, x, y + s);
  ctx.bezierCurveTo(x, y + s * 0.77, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3);
  ctx.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
  ctx.closePath();
}

function spriteTexto(texto, alto) {
  const fuente = 'bold 64px "Share Tech Mono", "Courier New", monospace';
  const cv = document.createElement('canvas');
  const ctx = cv.getContext('2d');
  ctx.font = fuente;
  const w = Math.ceil(ctx.measureText(texto).width);
  const pad = 30, corazonW = 54;
  cv.width = w + corazonW + pad * 2;
  cv.height = 110;
  ctx.font = fuente;
  ctx.textBaseline = 'middle';
  ctx.shadowColor = CONFIG.colorTexto;
  ctx.fillStyle = CONFIG.colorNucleoTexto;
  for (const blur of [24, 12, 4]) {
    ctx.shadowBlur = blur;
    ctx.fillText(texto, pad, cv.height / 2);
  }
  ctx.shadowBlur = 14;
  ctx.fillStyle = '#ff2d6f';
  dibujarCorazon(ctx, pad + w + corazonW / 2 + 4, cv.height / 2 - 20, 40);
  ctx.fill();
  return spriteDeCanvas(cv, alto);
}

// ---------- Frases alrededor y POR ENCIMA del corazón ----------
const flotantes = [];
const grupoFrases = new THREE.Group();
scene.add(grupoFrases);

const nFrases = CONFIG.frases.length;
for (let i = 0; i < nFrases; i++) {
  const texto = CONFIG.frases[i];
  const alto = rnd(0.65, 1.0);
  const s = spriteTexto(texto, alto);
  s.layers.set(CLEAR_LAYER);

  const ang = (i / nFrases) * Math.PI * 2 + rnd(-0.35, 0.35);
  const radio = rnd(7.5, 16);
  const y = rnd(HEART_Y - 0.5, HEART_Y + 9.5);

  s.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);
  s.userData = { y0: y, fase: Math.random() * 6.28, amp: rnd(0.15, 0.35) };
  grupoFrases.add(s);
  flotantes.push(s);
}

// ---------- Imágenes PNG (50 copias aleatorias de 1.png..15.png) ----------
const grupoImagenes = new THREE.Group();
scene.add(grupoImagenes);
const texturasImagenes = [];
const loader = new THREE.TextureLoader();

await Promise.all(CONFIG.imagenes.map((ruta, idx) => new Promise(resolve => {
  loader.load(
    ruta,
    tex => {
      tex.colorSpace = THREE.SRGBColorSpace;
      texturasImagenes[idx] = tex;
      resolve();
    },
    undefined,
    () => {
      console.warn('No se pudo cargar:', ruta);
      texturasImagenes[idx] = null;
      resolve();
    }
  );
})));

const spritesImagenes = [];
let idxImg = 0;
for (let i = 0; i < CONFIG.copiasImagenes; i++) {
  let indice = idxImg % CONFIG.imagenes.length;
  if (i >= CONFIG.imagenes.length) {
    indice = Math.floor(Math.random() * CONFIG.imagenes.length);
  }
  idxImg++;

  const tex = texturasImagenes[indice];
  if (!tex) continue;

  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    opacity: CONFIG.opacidadImagenes,
    depthWrite: false,
  });

  const sp = new THREE.Sprite(mat);
  sp.layers.set(CLEAR_LAYER);

  const aspect = tex.image.width / tex.image.height || 1;
  const alto = rnd(1.0, 1.9);
  sp.scale.set(alto * aspect, alto, 1);

  const ang = Math.random() * Math.PI * 2;
  const radio = rnd(6.5, 14.5);
  const y = rnd(HEART_Y - 1.0, HEART_Y + 8.5);
  sp.position.set(Math.cos(ang) * radio, y, Math.sin(ang) * radio);

  sp.userData = {
    indice,
    carta: Math.floor(indice / 3), // 0..14 -> 0..4
    y0: y,
    fase: Math.random() * 6.28,
    amp: rnd(0.2, 0.45),
  };

  grupoImagenes.add(sp);
  spritesImagenes.push(sp);
}

// ---------- Corazones que suben ----------
const cvCorazon = (() => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 15, 0, 115);
  g.addColorStop(0, '#ff5a8a');
  g.addColorStop(1, '#b0002a');
  ctx.shadowColor = '#ff2d6f';
  ctx.shadowBlur = 16;
  ctx.fillStyle = g;
  dibujarCorazon(ctx, 64, 18, 92);
  ctx.fill();
  return cv;
})();

const subiendo = [];
for (let i = 0; i < Math.floor(35 * Q); i++) {
  const s = spriteDeCanvas(cvCorazon, rnd(0.25, 0.55), true);
  s.layers.set(CLEAR_LAYER);
  const reiniciar = (inicial) => {
    const r = rnd(3, 18), a = Math.random() * Math.PI * 2;
    s.position.set(Math.cos(a) * r, inicial ? rnd(0, 13) : 0, Math.sin(a) * r);
    s.userData.vel = rnd(0.4, 1.0);
  };
  s.userData.reiniciar = reiniciar;
  reiniciar(true);
  scene.add(s);
  subiendo.push(s);
}

// ---------- Ciclo del corazón ----------
const CICLO = 16;
let tCiclo = 15;
function progreso(t) {
  if (t < 4) return t / 4;
  if (t < 13) return 1;
  if (t < 15) return 1 - (t - 13) / 2;
  return 0;
}

// ---------- Lógica de cartas / juego ----------
const encontradas = new Set(); // Se reinicia al recargar (0/5)
const TOTAL_CARTAS = CONFIG.cartas.length;

const raycaster = new THREE.Raycaster();
raycaster.layers.enableAll();
const mouseNdc = new THREE.Vector2();

const overlay = document.getElementById('carta-overlay');
const cartaCaja = document.getElementById('carta-caja');
const cartaCabecera = document.getElementById('carta-cabecera');
const cartaContenido = document.getElementById('carta-contenido');
const cartaImagen = document.getElementById('carta-imagen');
const cartaCerrar = document.getElementById('carta-cerrar');
const cartaCorazones = document.getElementById('carta-corazones');
const contadorEl = document.getElementById('contador');
const bannerFinal = document.getElementById('banner-final');

let bannerTimeout = null;

function actualizarContador() {
  contadorEl.textContent = `Cartas encontradas: ${encontradas.size} / ${TOTAL_CARTAS}`;
}

function cerrarCarta() {
  overlay.classList.add('oculto');
}
cartaCerrar.addEventListener('click', cerrarCarta);
overlay.addEventListener('click', e => {
  if (e.target === overlay) cerrarCarta();
});

function lanzarCorazonesCarta() {
  cartaCorazones.innerHTML = '';
  const cantidad = 18;
  for (let i = 0; i < cantidad; i++) {
    const h = document.createElement('span');
    h.className = 'carta-corazon';
    h.textContent = '❤';
    const lado = i % 2 === 0 ? rnd(4, 26) : rnd(74, 96); // izquierda/derecha alrededor de la carta
    const top = rnd(5, 90);
    h.style.left = `${lado}%`;
    h.style.top = `${top}%`;
    h.style.animationDelay = `${rnd(0, 0.4)}s`;
    h.style.fontSize = `${rnd(16, 30)}px`;
    cartaCorazones.appendChild(h);
  }
  setTimeout(() => { cartaCorazones.innerHTML = ''; }, 2400);
}

function mostrarBannerFinal() {
  bannerFinal.classList.remove('oculto');
  clearTimeout(bannerTimeout);
  bannerTimeout = setTimeout(() => {
    bannerFinal.classList.add('oculto');
  }, 4600);
}

function abrirCarta(indiceCarta) {
  const carta = CONFIG.cartas[indiceCarta % TOTAL_CARTAS];
  const primeraVez = !encontradas.has(indiceCarta);

  if (primeraVez) {
    encontradas.add(indiceCarta);
    actualizarContador();
  }

  cartaCabecera.textContent = carta.titulo;
  cartaContenido.textContent = carta.texto;

  // Imagen aleatoria debajo del texto
  const imgRandom = CONFIG.imagenes[Math.floor(Math.random() * CONFIG.imagenes.length)];
  cartaImagen.src = imgRandom;

  overlay.classList.remove('oculto');

  if (primeraVez) {
    lanzarCorazonesCarta();
  }

  if (encontradas.size === TOTAL_CARTAS && primeraVez) {
    setTimeout(() => {
      cerrarCarta();
      mostrarBannerFinal();
    }, 1200);
  }
}

let down = null;
renderer.domElement.addEventListener('pointerdown', e => {
  down = [e.clientX, e.clientY];
});
renderer.domElement.addEventListener('pointerup', e => {
  if (!down) return;
  const mov = Math.hypot(e.clientX - down[0], e.clientY - down[1]);
  down = null;
  if (mov >= 8) return;

  mouseNdc.x = (e.clientX / innerWidth) * 2 - 1;
  mouseNdc.y = -(e.clientY / innerHeight) * 2 + 1;
  raycaster.setFromCamera(mouseNdc, camera);
  const hits = raycaster.intersectObjects(spritesImagenes, false);
  if (hits.length > 0) {
    const cardIdx = hits[0].object.userData.carta;
    abrirCarta(cardIdx);
    return;
  }

  if (tCiclo >= 4 && tCiclo < 13) tCiclo = 13;
});

// ---------- Interfaz ----------
document.getElementById('titulo').textContent = CONFIG.titulo;
actualizarContador();
requestAnimationFrame(() => {
  document.getElementById('titulo').classList.add('visible');
  document.getElementById('pista').classList.add('visible');
});

// ---------- Redimensionar ----------
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  bloomComposer.setSize(innerWidth, innerHeight);
  finalComposer.setSize(innerWidth, innerHeight);
  U.uScale.value = 60 * innerHeight / 900;
});

// ---------- Bucle de animación ----------
const clock = new THREE.Clock();
function animar() {
  requestAnimationFrame(animar);
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;
  U.uTime.value = t;

  tCiclo = (tCiclo + dt) % CICLO;
  uProgress.value = progreso(tCiclo);

  corazon.rotation.y = Math.atan2(camera.position.x, camera.position.z);

  galaxia.rotation.y += dt * 0.06;
  grupoFrases.rotation.y += dt * 0.035;
  grupoImagenes.rotation.y += dt * 0.045;

  for (const s of flotantes) {
    s.position.y = s.userData.y0 + Math.sin(t * 1.2 + s.userData.fase) * s.userData.amp;
  }
  for (const s of spritesImagenes) {
    s.position.y = s.userData.y0 + Math.sin(t * 1.1 + s.userData.fase) * s.userData.amp;
  }

  for (const s of subiendo) {
    s.position.y += s.userData.vel * dt;
    s.material.opacity = Math.sin(Math.PI * Math.min(s.position.y / 13, 1)) * 0.8;
    if (s.position.y > 13) s.userData.reiniciar(false);
  }

  controls.update();

  camera.layers.set(BLOOM_LAYER);
  bloomComposer.render();

  camera.layers.set(BLOOM_LAYER);
  camera.layers.enable(CLEAR_LAYER);
  finalComposer.render();
}
animar();