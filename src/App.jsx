import React, { useState, useEffect, useRef } from "react";

/* "I love you", one entry per language. */
const RAW = `English:I love you|Hindi:मैं तुमसे प्यार करता हूँ|French:Je t'aime|Japanese:愛してる|Spanish:Te quiero|Tamil:நான் உன்னை காதலிக்கிறேன்|Arabic:أحبك|Korean:사랑해|Italian:Ti amo|Bengali:আমি তোমাকে ভালোবাসি|Russian:Я тебя люблю|Chinese:我爱你|German:Ich liebe dich|Marathi:माझं तुझ्यावर प्रेम आहे|Greek:Σ' αγαπώ|Thai:ฉันรักคุณ|Portuguese:Eu te amo|Telugu:నేను నిన్ను ప్రేమిస్తున్నాను|Hebrew:אני אוהב אותך|Swahili:Nakupenda|Dutch:Ik hou van jou|Gujarati:હું તને પ્રેમ કરું છું|Persian:دوستت دارم|Turkish:Seni seviyorum|Kannada:ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ|Vietnamese:Anh yêu em|Armenian:Ես քեզ սիրում եմ|Hawaiian:Aloha wau iā ʻoe|Malayalam:ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു|Georgian:მე შენ მიყვარხარ|Polish:Kocham cię|Punjabi:ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ|Amharic:እወድሃለሁ|Zulu:Ngiyakuthanda|Urdu:میں تم سے محبت کرتا ہوں|Swedish:Jag älskar dig|Odia:ମୁଁ ତୁମକୁ ଭଲ ପାଏ|Khmer:ខ្ញុំស្រលាញ់អ្នក|Norwegian:Jeg elsker deg|Assamese:মই তোমাক ভাল পাওঁ|Burmese:ငါမင်းကိုချစ်တယ်|Danish:Jeg elsker dig|Nepali:म तिमीलाई माया गर्छु|Lao:ຂ້ອຍຮັກເຈົ້າ|Finnish:Minä rakastan sinua|Sinhala:මම ඔයාට ආදරෙයි|Tibetan:ང་ཁྱེད་རང་ལ་དགའ་པོ་ཡོད|Icelandic:Ég elska þig|Sanskrit:अहं त्वयि स्निह्यामि|Cantonese:我愛你|Estonian:Ma armastan sind|Konkani:हांव तुजो मोग करतां|Latvian:Es tevi mīlu|Maithili:हम अहाँसँ प्रेम करैत छी|Lithuanian:Aš tave myliu|Bhojpuri:हम तोहरा से प्यार करीले|Czech:Miluji tě|Sindhi:مان توکي پيار ڪريان ٿو|Slovak:Ľúbim ťa|Pashto:زه له تا سره مينه لرم|Hungarian:Szeretlek|Kurdish:Ez ji te hez dikim|Romanian:Te iubesc|Yiddish:איך האָב דיך ליב|Bulgarian:Обичам те|Mongolian:Би чамд хайртай|Serbian:Волим те|Kazakh:Мен сені жақсы көремін|Croatian:Volim te|Uzbek:Men seni sevaman|Slovene:Ljubim te|Kyrgyz:Мен сени сүйөм|Macedonian:Те сакам|Tatar:Мин сине яратам|Albanian:Të dua|Azerbaijani:Mən səni sevirəm|Ukrainian:Я тебе кохаю|Indonesian:Aku cinta kamu|Belarusian:Я цябе кахаю|Malay:Saya cintakan awak|Irish:Tá grá agam duit|Tagalog:Mahal kita|Scottish Gaelic:Tha gaol agam ort|Cebuano:Gihigugma tika|Welsh:Rwy'n dy garu di|Javanese:Aku tresna kowe|Breton:Da garout a ran|Sundanese:Abdi bogoh ka anjeun|Basque:Maite zaitut|Maori:E aroha ana ahau ki a koe|Catalan:T'estimo|Samoan:Ou te alofa ia te oe|Galician:Quérote|Tongan:'Oku ou 'ofa atu|Maltese:Inħobbok|Fijian:Au lomani iko|Luxembourgish:Ech hunn dech gär|Xhosa:Ndiyakuthanda|Frisian:Ik hâld fan dy|Afrikaans:Ek is lief vir jou|Latin:Te amo|Somali:Waan ku jeclahay|Esperanto:Mi amas vin|Hausa:Ina son ka|Haitian Creole:Mwen renmen ou|Yoruba:Mo nifẹ rẹ|Quechua:Kuyayki|Igbo:A hụrụ m gị n'anya|Guarani:Rohayhu|Shona:Ndinokuda|Nahuatl:Nimitztlazohtla|Sesotho:Kea u rata|Navajo:Ayóó ánííníshní|Setswana:Ke a go rata|Cherokee:ᎬᎨᏳᎢ|Kinyarwanda:Ndagukunda|Inuktitut:ᓇᒡᓕᒋᕙᒋᑦ|Malagasy:Tiako ianao|Greenlandic:Asavakkit|Wolof:Dama la nob`;
const LOVE = RAW.split("|").map((s) => s.split(":"));

/* ---------- textures: petals written entirely in text ---------- */
const SIZE = 1024;
function textTexture(seed, kind) {
  const el = document.createElement("canvas");
  el.width = el.height = SIZE;
  const g = el.getContext("2d");
  const green = kind !== "petal";
  g.fillStyle = green ? "#0c2b1b" : "#35010a";
  g.fillRect(0, 0, SIZE, SIZE);
  g.font = "700 18px system-ui, sans-serif";
  g.textBaseline = "middle";
  const inks = green ? ["#79d196", "#b4f0c5", "#55ad73"] : ["#ff2a40", "#ff8791", "#e3152f", "#ffb3ba"];
  let n = seed, count = 0, row = 0;
  /* rows run from the base of the petal (bottom) to the tip (top) */
  for (let x = 10; x < SIZE; x += 20, row++) {
    g.save();
    g.translate(x, SIZE);
    g.rotate(-Math.PI / 2);
    g.fillStyle = inks[row % inks.length];
    for (let at = -((row * 37) % 60); at < SIZE; n++, count++) {
      const s = LOVE[n % LOVE.length][1];
      g.fillText(s, at, 0);
      at += g.measureText(s).width + 9;
    }
    g.restore();
  }
  if (kind === "petal") {
    const tip = g.createLinearGradient(0, 0, 0, SIZE);
    tip.addColorStop(0, "rgba(255,90,105,.22)");
    tip.addColorStop(0.35, "rgba(255,40,60,0)");
    tip.addColorStop(1, "rgba(20,0,3,.7)");
    g.fillStyle = tip;
    g.fillRect(0, 0, SIZE, SIZE);
  }
  return { el, count };
}

/* ---------- geometry ---------- */
/* each vertex: uv(2) scatter(4) petal(4: azimuth, layer, length, width) pos(3) mode(1) */
const STRIDE = 14;
let rnd = 7;
const random = () => ((rnd = (rnd * 16807) % 2147483647) / 2147483647);

/* a sheet cut into small separate tiles, so it can fly apart into lines of text */
function sheet(out, petal, mode, place, cols = 12, rows = 34) {
  for (let j = 0; j < rows; j++) {
    const scatter = [(random() < 0.5 ? -1 : 1) * (2 + random() * 6), (random() - 0.5) * 0.5, (random() - 0.5) * 3, random()];
    for (let i = 0; i < cols; i++)
      [[0, 0], [1, 0], [0, 1], [0, 1], [1, 0], [1, 1]].forEach(([a, b]) => {
        const u = (i + a) / cols, v = (j + b) / rows;
        out.push(u, v, ...scatter, ...petal, ...(place ? place(u, v) : [0, 0, 0]), mode);
      });
  }
}

const LAYERS = [7, 7, 6, 5, 5, 4, 3];
const stemAt = (v) => [Math.sin(v * 2.6) * 0.16 * v, -v * 3.9, 0];

function buildScene() {
  rnd = 7;
  const groups = [[], [], [], []];
  let index = 0;
  LAYERS.forEach((n, layer) => {
    for (let i = 0; i < n; i++, index++) {
      const azimuth = layer * 2.39996 + (i / n) * Math.PI * 2 + (random() - 0.5) * 0.16;
      const length = 1.68 - layer * 0.14 + random() * 0.07;
      const width = 0.92 - layer * 0.085;
      sheet(groups[index % 4], [azimuth, layer, length, width], 0);
    }
  });
  const leaf = [];
  sheet(leaf, [0.5, 1.7, 1.45, 0.38], 1);
  sheet(leaf, [3.5, 2.5, 1.2, 0.32], 1);
  for (let i = 0; i < 5; i++) sheet(leaf, [i * 1.2566 + 0.3, 0.03, 0.85, 0.15], 1);
  const stem = [];
  sheet(stem, [0, 0, 0, 0], 2, (u, v) => {
    const [x, y, z] = stemAt(v), a = u * Math.PI * 2;
    return [x + Math.cos(a) * 0.06, y, z + Math.sin(a) * 0.06];
  }, 8, 50);
  return { groups, leaf, stem };
}

/* ---------- shaders ---------- */
const VERT = `
attribute vec2 uv; attribute vec4 scatter; attribute vec4 petal; attribute vec3 pos; attribute float mode;
uniform mat4 matrix; uniform float assemble; uniform float bloom;
varying vec2 vUv; varying vec3 vNormal; varying vec3 vPos; varying float vMode; varying float vLayer;

vec3 surface(float s, float v) {
  float layer = petal.y, len = petal.z, k = layer / 6.0;
  float open = smoothstep(0.0, 1.0, clamp(bloom * 1.6 - k * 0.6, 0.0, 1.0));
  float start = mix(1.05 - k * 0.45, 1.6 - k * 1.2, open);
  float curl = mix(-1.9 + k * 0.1, -1.35 + k * 0.45, open);
  float roll = mix(0.0, 1.5 - k * 1.3, open);
  float width = petal.w * pow(v + 0.035, 0.5) * (1.0 - 0.22 * v * v * v);
  float base = k * 0.2, wrap = mix(1.0, 0.92, open), r0 = 0.05;
  if (mode > 0.5) {
    start = petal.y < 0.1 ? 1.75 : 1.15; curl = petal.y < 0.1 ? 0.5 : 0.75; roll = 0.0;
    base = -layer; wrap = 0.25; r0 = 0.04;
    width = petal.w * pow(max(sin(3.14159 * v), 0.0), 0.9);
  }
  /* walk along the petal's spine: bowl shaped, with the lip rolling outward */
  float r = r0, y = base, step = v / 10.0, angle = start;
  for (int i = 0; i < 10; i++) {
    float q = (float(i) + 0.5) * step;
    angle = start + curl * q + roll * smoothstep(0.6, 1.0, q) * (1.0 + 0.35 * s * s);
    r += sin(angle) * len * step;
    y += cos(angle) * len * step;
  }
  /* wrap the width around the centre of the flower, like a cup */
  float across = s * width;
  float radius = max(r, width * 0.72 + 0.02);
  float turn = across / radius;
  vec2 cupped = vec2(r - radius + radius * cos(turn), radius * sin(turn));
  vec2 q = mix(vec2(r, across), cupped, wrap);
  if (mode < 0.5) {
    q.x += s * 0.035 * (0.3 + v);                                   /* overlap: the spiral */
    y += sin(s * 4.0 + petal.x * 3.0) * 0.05 * v * v * v * open;    /* soft wave on the lip */
  }
  float c = cos(petal.x), n = sin(petal.x);
  return vec3(c * q.x - n * q.y, y, n * q.x + c * q.y);
}

void main() {
  float s = uv.x * 2.0 - 1.0, v = uv.y;
  vec3 p; vec3 n = vec3(0.0, 0.0, 1.0);
  if (mode > 1.5) p = pos;
  else {
    p = surface(s, v);
    n = normalize(cross(surface(s + 0.03, v) - p, surface(s, v + 0.02) - p) + vec3(0.0, 0.00001, 0.0));
    if (mode > 0.5) p.x += sin(petal.y * 0.667) * 0.16 * petal.y / 3.9;
  }
  vPos = p;
  float t = clamp(assemble * 1.6 - scatter.w * 0.6, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);
  p += scatter.xyz * (1.0 - t);
  vUv = uv; vNormal = n; vMode = mode; vLayer = petal.y;
  gl_Position = matrix * vec4(p, 1.0);
}`;

const FRAG = `
precision highp float;
uniform sampler2D map; uniform vec3 eye;
varying vec2 vUv; varying vec3 vNormal; varying vec3 vPos; varying float vMode; varying float vLayer;
void main() {
  float s = vUv.x * 2.0 - 1.0;
  float edge = 0.0;
  if (vMode < 0.5) {
    /* one smooth, rounded petal edge with a slight notch */
    float top = 1.0 - 0.2 * s * s * s * s - 0.05 * s * s - 0.03 * exp(-s * s * 40.0);
    if (vUv.y > top) discard;
    edge = max(smoothstep(top - 0.035, top, vUv.y), 0.6 * smoothstep(0.93, 1.0, abs(s)));
  }
  vec3 color = texture2D(map, vUv).rgb;
  if (vMode > 1.5) { gl_FragColor = vec4(color * 0.95, 1.0); return; }
  vec3 n = normalize(vNormal);
  vec3 view = normalize(eye - vPos);
  if (dot(n, view) < 0.0) n = -n;
  vec3 light = normalize(vec3(0.45, 0.85, 0.35));
  float diffuse = max(dot(n, light) * 0.6 + 0.4, 0.0);
  float sheen = pow(1.0 - max(dot(n, view), 0.0), 3.0);
  color *= 0.5 + 0.85 * diffuse;
  if (vMode < 0.5) {
    color *= 0.38 + 0.68 * smoothstep(0.05, 0.85, vUv.y) + (6.0 - vLayer) * 0.012;
    color += vec3(0.28, 0.02, 0.05) * sheen;
    color = mix(color, vec3(1.0, 0.32, 0.38), edge * 0.55);
  }
  gl_FragColor = vec4(color, 1.0);
}`;

/* ---------- camera ---------- */
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const norm = (a) => { const l = Math.hypot(...a); return a.map((x) => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function viewProjection(eye, target, aspect) {
  const z = norm(sub(eye, target)), x = norm(cross([0, 1, 0], z)), y = cross(z, x);
  const f = 1 / Math.tan(0.34), near = 0.1, far = 60;
  const view = [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1];
  const proj = [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0];
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      for (let k = 0; k < 4; k++) out[c * 4 + r] += proj[k * 4 + r] * view[c * 4 + k];
  return out;
}

/* ---------- timeline: [second, assemble, bloom, elevation, distance, lookY, turn] ---------- */
const KEYS = [
  [0, 0, 0, 0.12, 10.5, -0.9, 0],
  [3.2, 1, 0, 0.12, 9.6, -0.9, 0.5],
  [4.4, 1, 0, 0.16, 9.2, -0.8, 0.8],
  [7.6, 1, 1, 0.72, 7.6, -0.2, 1.7],
  [9.6, 1, 1, 0.95, 2.5, 0.45, 2.4],
  [11.6, 1, 1, 0.66, 1.9, 0.55, 2.9],
  [13.8, 1, 1, 0.5, 8.6, -0.7, 4.1],
  [15.8, 1, 1, 0.2, 10.2, -1.2, 4.9],
  [16.6, 1, 1, 0.3, 9.6, -1.0, 5.3],
  [18, 0, 0.6, 0.2, 10.5, -0.9, 6.28],
];
const LOOP = 18;
function frameAt(t) {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1][0]) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  let f = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
  f = f * f * (3 - 2 * f);
  return a.map((v, k) => v + (b[k] - v) * f);
}

/* ---------- renderer ---------- */
function createRenderer(canvas) {
  const gl = canvas.getContext("webgl", { antialias: true });
  if (!gl) return null;
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(([type, src]) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    gl.attachShader(program, sh);
  });
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);

  const attributes = [["uv", 2], ["scatter", 4], ["petal", 4], ["pos", 3], ["mode", 1]].map(([name, n]) => [gl.getAttribLocation(program, name), n]);
  const uniform = (n) => gl.getUniformLocation(program, n);
  const uMatrix = uniform("matrix"), uAssemble = uniform("assemble"), uBloom = uniform("bloom"), uEye = uniform("eye");
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");

  let written = 0;
  const mesh = (data, image, times) => {
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image.el);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    gl.generateMipmap(gl.TEXTURE_2D);
    written += image.count * times;
    return { buffer, texture, size: data.length / STRIDE };
  };

  const scene = buildScene();
  const petals = LAYERS.reduce((a, b) => a + b);
  const meshes = [
    ...scene.groups.map((data, i) => mesh(data, textTexture(i * 31, "petal"), Math.ceil((petals - i) / 4))),
    mesh(scene.leaf, textTexture(57, "leaf"), 7),
    mesh(scene.stem, textTexture(83, "stem"), 1),
  ];

  return {
    written,
    draw(t, spin, tilt, zoom) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
      gl.clearColor(0.043, 0.008, 0.016, 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const [, assemble, bloom, elevation, distance, lookY, turn] = frameAt(t);
      const e = Math.max(-0.2, Math.min(1.45, elevation + tilt));
      const d = (distance * zoom) / Math.min(1, (w / h) * 1.1) ** 0.6;
      const a = turn + spin;
      const eye = [Math.sin(a) * Math.cos(e) * d, lookY + Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d];
      gl.uniformMatrix4fv(uMatrix, false, viewProjection(eye, [0, lookY, 0], w / h));
      gl.uniform1f(uAssemble, assemble);
      gl.uniform1f(uBloom, bloom);
      gl.uniform3fv(uEye, eye);
      meshes.forEach((m) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, m.buffer);
        gl.bindTexture(gl.TEXTURE_2D, m.texture);
        let offset = 0;
        attributes.forEach(([at, n]) => {
          gl.enableVertexAttribArray(at);
          gl.vertexAttribPointer(at, n, gl.FLOAT, false, STRIDE * 4, offset);
          offset += n * 4;
        });
        gl.drawArrays(gl.TRIANGLES, 0, m.size);
      });
    },
  };
}

/* ---------- page ---------- */
const CODE = LOVE.map(([l, p]) => [l, p]);

export default function LoveRose() {
  const canvasRef = useRef(null);
  const state = useRef({ t: 0, spin: 0, tilt: 0, zoom: 1, paused: false, drag: null });
  const [hud, setHud] = useState({ count: 0, langs: 0, chars: 0 });
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const renderer = createRenderer(canvasRef.current);
    if (!renderer) { setFailed(true); return; }
    const s = state.current;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      s.t = 8; s.paused = true; setPaused(true);
    }
    const perLine = CODE.map(([l, p]) => `['${l}', '${p}'],`.length);
    const total = perLine.reduce((a, b) => a + b);
    let raf, last, shownAt = 0;
    const tick = (now) => {
      const dt = Math.min(0.1, (now - (last ?? now)) / 1000);
      last = now;
      if (!s.paused) s.t = (s.t + dt) % LOOP;
      renderer.draw(s.t, s.spin, s.tilt, s.zoom);
      if (now - shownAt > 60) {
        shownAt = now;
        const up = Math.min(1, s.t / 3.4);
        setHud({
          count: Math.round(renderer.written * up),
          langs: Math.round(LOVE.length * up),
          chars: Math.floor(total * Math.min(1, s.t / 16.5)),
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const wheel = (e) => {
      e.preventDefault();
      s.zoom = Math.max(0.45, Math.min(1.7, s.zoom * Math.exp(e.deltaY * 0.001)));
    };
    const el = canvasRef.current;
    el.addEventListener("wheel", wheel, { passive: false });
    return () => { cancelAnimationFrame(raf); el.removeEventListener("wheel", wheel); };
  }, []);

  const down = (e) => {
    state.current.drag = [e.clientX, e.clientY];
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const s = state.current;
    if (!s.drag) return;
    s.spin -= (e.clientX - s.drag[0]) * 0.008;
    s.tilt += (e.clientY - s.drag[1]) * 0.005;
    s.drag = [e.clientX, e.clientY];
  };
  const up = () => (state.current.drag = null);
  const toggle = () => { state.current.paused = !state.current.paused; setPaused(state.current.paused); };
  const replay = () => {
    Object.assign(state.current, { t: 0, spin: 0, tilt: 0, zoom: 1, paused: false });
    setPaused(false);
  };

  /* the typing code panel */
  const lines = [];
  let left = hud.chars;
  for (let i = 0; i < CODE.length; i++) {
    const [l, p] = CODE[i], full = `['${l}', '${p}'],`.length;
    lines.push({ n: i + 1, l, p, typed: Math.min(full, left), full });
    if (left < full) break;
    left -= full;
  }

  return (
    <div className="rose-app">
      <style>{CSS}</style>
      <div className="bar"><i /><i /><i /><span>Happy Anniversary Ishita</span></div>

      <div className="stage">
        <canvas ref={canvasRef} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                role="img" aria-label="A red rose made of I love you, assembling and blooming" />
        <div className="count">
          <strong>{hud.count.toLocaleString("en-US")}</strong>
          <span>times “I love you”</span>
          <span>{hud.langs} languages</span>
        </div>
        <div className="controls">
          <button onClick={toggle}>{paused ? "Play" : "Pause"}</button>
          <button onClick={replay}>Replay</button>
        </div>
        {failed && <p className="fail">This browser has WebGL turned off, so the 3D rose cannot be drawn.</p>}
      </div>

      <h1>I wrote “I Love You” in {LOVE.length} languages, just for you</h1>

      <div className="code">
        <div className="tab">love.js</div>
        <ol>
          {lines.slice(-7).map((x, i, all) => {
            const head = `['${x.l}', `;
            return (
              <li key={x.n} className={i === all.length - 1 ? "now" : ""}>
                <b>{x.n}</b>
                <span dir="ltr">
                  {head.slice(0, x.typed)}
                  <em>
                    {x.typed > head.length && "'"}
                    <bdi>{x.p.slice(0, Math.max(0, x.typed - head.length - 1))}</bdi>
                    {x.typed >= x.full - 2 && "'],"}
                  </em>
                  {i === all.length - 1 && <u />}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

const CSS = `
html,body{margin:0;height:100%;background:#0b0204}
#root{height:100%}
.rose-app{box-sizing:border-box;height:100%;min-height:600px;max-width:560px;margin:0 auto;display:flex;flex-direction:column;background:#0b0204;color:#fbeaec;font-family:"JetBrains Mono",ui-monospace,monospace;
  padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:10px}
.rose-app .bar{display:flex;gap:6px;align-items:center;font-size:11px;color:#9a6a70}
.rose-app .bar i{width:8px;height:8px;border-radius:50%;background:#e3152f}
.rose-app .bar i+i{background:#8f0d1f}.rose-app .bar i+i+i{background:#57101a}
.rose-app .bar span{margin:0 auto;font:400 22px "DM Serif Display",Georgia,serif;color:#ff5b6b}
.rose-app .stage{position:relative;flex:1;min-height:240px}
.rose-app canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}
.rose-app .count{position:absolute;top:8px;left:0;display:flex;flex-direction:column;font-size:11px;color:#c79aa0;pointer-events:none;text-shadow:0 1px 6px #000}
.rose-app .count strong{font:400 32px "DM Serif Display",Georgia,serif;color:#fff;font-variant-numeric:tabular-nums}
.rose-app .controls{position:absolute;right:0;bottom:6px;display:flex;gap:6px}
.rose-app button{font:11px inherit;color:#fbeaec;background:#1c060acc;border:1px solid #6b1a26;border-radius:99px;padding:6px 12px;cursor:pointer}
.rose-app button:focus-visible{outline:2px solid #fff}
.rose-app .fail{position:absolute;top:45%;width:100%;text-align:center}
.rose-app h1{font:400 clamp(20px,6vw,28px)/1.2 "DM Serif Display",Georgia,serif;text-align:center;margin:10px 0;text-wrap:balance}
.rose-app .code{background:#14050a;border-radius:8px;padding:8px 10px;font-size:11px}
.rose-app .tab{display:inline-block;color:#ff5b6b;border-bottom:2px solid #e3152f;padding-bottom:3px}
.rose-app ol{list-style:none;margin:6px 0 0;padding:0;height:126px}
.rose-app li{display:flex;gap:10px;height:18px;line-height:18px;white-space:nowrap;overflow:hidden}
.rose-app li.now{background:#2a0a12}
.rose-app li b{width:24px;flex:none;text-align:right;font-weight:400;color:#6e464c}
.rose-app li span{min-width:0}
.rose-app li em{font-style:normal;color:#ff5b6b}
.rose-app li u{display:inline-block;width:1px;height:12px;background:#fff;vertical-align:-2px}
`;
