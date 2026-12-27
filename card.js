// Turns the last page's card into an 12 second 1080 x 1920 film, on the reader's own phone. Nothing is uploaded.
(() => {
const W = 1080, H = 1920, FPS = 30, N = 360, K = 1080 / 334;
const SERIF = "'Noto Serif TC', serif", HAND = 'RewindHand, serif';
const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const part = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const picture = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const svg = (s) => picture('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s));

async function painter(info) {
const word = await picture('assets/word.webp?v=14a9060d'), poster = await picture('assets/poster.jpg?v=5ac55f19');
const icon = info.icon ? await svg(info.icon.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/width="\d+"/, 'width="200"').replace(/height="\d+"/, 'height="192"').replace(/style="[^"]*"/, '')) : null;
const light = await svg('<svg xmlns="http://www.w3.org/2000/svg" width="660" height="1200" viewBox="-50 0 220 400"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE0A0" stop-opacity=".61"/><stop offset=".45" stop-color="#FFDFA6" stop-opacity=".24"/><stop offset="1" stop-color="#FFDFA6" stop-opacity="0"/></linearGradient><radialGradient id="b"><stop offset="0" stop-color="#FFDB8A" stop-opacity=".75"/><stop offset="1" stop-color="#FFDB8A" stop-opacity="0"/></radialGradient><filter id="f" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="5.6"/></filter></defs><path d="M22 112L-22 390H142L98 112Z" fill="url(#a)" filter="url(#f)"/><circle cx="60" cy="120" r="46" fill="url(#b)"/><path d="M43 111A17 17 0 0 0 77 111Z" fill="#FFD36B"/></svg>');
await Promise.all([document.fonts.load('41px RewindHand', info.lines.join('')), document.fonts.load("700 20px 'Noto Serif TC'", info.name + info.wx + info.url)]);
const c = document.createElement('canvas'); c.width = W; c.height = H;
const g = c.getContext('2d', { alpha: false }), v = info.video;
const strokes = [['M60 -90V46', 136], ['M50 46H70V59H50Z', 66], ['M50 59Q21 68 11 110H109Q99 68 70 59', 205], ['M43 111A17 17 0 0 0 77 111', 54]].map(([d, l]) => [new Path2D(d), l]);
const back = (s, w, h) => { const k = Math.max(W / w, H / h); g.drawImage(s, (W - w * k) / 2, (H - h * k) / 2, w * k, h * k); };
const text = (s, x, y, size, font, o = 1, right) => { g.globalAlpha = o; g.font = font.replace('$', size + 'px'); g.textAlign = right ? 'right' : 'left'; g.fillText(s, x, y); g.globalAlpha = 1; };

// the light flickers once, like a real one
const lit = (t) => { const p = part(t, 1.3, 2.1); return p <= 0 ? 0 : p < .12 ? .9 : p < .38 ? .1 : p < .46 ? .8 : p < .58 ? .35 : 1; };
return { c, draw(t) {
const on = lit(t);
if (v && v.readyState >= 2 && v.videoWidth) back(v, v.videoWidth, v.videoHeight); else back(poster, poster.width, poster.height);
const s = g.createLinearGradient(0, 0, 0, H), d = .2 * (1 - on);
[[0, .62], [.4, .5], [.62, .36], [1, .72]].forEach(([p, a]) => s.addColorStop(p, 'rgba(28,14,52,' + Math.min(.9, a + d) + ')'));
g.fillStyle = s; g.fillRect(0, 0, W, H);
g.drawImage(word, 66, 292, 138 * K, 47 * K);

g.save();
g.translate(686, 184); g.scale(2.587, 2.587);
g.translate(60, -90); g.rotate(Math.sin(t * Math.PI * 2 / 8 * 1.5) * .04); g.translate(-60, 90);
if (on) { g.globalAlpha = on; g.drawImage(light, -50, 0, 220, 400); g.globalAlpha = 1; }
g.strokeStyle = '#FFFFFF'; g.lineWidth = 2.75; g.lineCap = g.lineJoin = 'round';
strokes.forEach(([p, l], i) => { const q = ease(part(t, .1 + i * .18, .75 + i * .18)); if (q <= 0) return; g.setLineDash(q < 1 ? [l * q, l * 2] : []); g.stroke(p); });
g.setLineDash([]); g.restore();

g.fillStyle = g.strokeStyle = '#FFFFFF'; g.textBaseline = 'alphabetic';
// the sentence is written one line at a time
const one = info.lines.length === 1, size1 = one ? 284 : 132;
info.lines.forEach((l, i) => {
const a = 2 + i * .85, q = part(t, a, a + (one ? 1.6 : .8)); if (q <= 0) return;
g.save(); g.font = size1 + 'px ' + HAND; g.textAlign = 'left';
const w = g.measureText(l).width + 40, x = 84, y = one ? 1020 : 760 + i * 186;
g.beginPath(); g.rect(x - 20, y - size1 * 1.2, w * q, size1 * 1.75); g.clip();
g.lineWidth = one ? 3.4 : 2.2; g.fillText(l, x, y); g.strokeText(l, x, y); g.restore();
});
const B = '700 $ ' + SERIF, f = ease(part(t, 4.7, 5.4)), e = ease(part(t, 5.2, 5.9));
info.by.concat('2026 Campus Rewind').forEach((l, i) => text(l, 84, 1250 + i * 64, 44, B, f));
g.globalAlpha = .45 * e; g.fillRect(84, 1448, 912, 3); g.globalAlpha = 1;
let size = 48; g.font = B.replace('$', size + 'px'); const need = g.measureText(info.name).width + (info.wx ? g.measureText(info.wx).width + 150 : 0); if (need > 912) size = Math.floor(size * 912 / need);
text(info.name, 84, 1532, size, B, e);
if (info.wx) { text(info.wx, 996, 1532, size, B, e, true); g.font = B.replace('$', size + 'px'); if (icon) { g.globalAlpha = e; g.drawImage(icon, 996 - g.measureText(info.wx).width - 100, 1532 - 62, 80, 77); g.globalAlpha = 1; } }
text(info.url, 84, 1618, 42, B, e);
} };
}

// H.264 only: it is what Instagram takes
const H264 = ['avc1.640028', 'avc1.4d0028', 'avc1.640032', 'avc1.42002a', 'avc1.42e028'];
async function film(info, tell, gone, codecs = H264, kind = 'avc') {
const p = await painter(info); let cfg = null;
if (window.VideoEncoder) for (const codec of codecs) {
const t = { codec, width: W, height: H, bitrate: 5e6, framerate: FPS, ...(kind === 'avc' ? { avc: { format: 'avc' } } : {}) };
try { if ((await VideoEncoder.isConfigSupported(t)).supported) { cfg = t; break; } } catch (e) {}
}
if (!cfg) { p.draw(12); const b = await new Promise((r) => p.c.toBlob(r, 'image/png')); return new File([b], 'campus-rewind-2026.png', { type: 'image/png' }); }
const { Muxer, ArrayBufferTarget } = await import(new URL('assets/mp4-muxer.js?v=ce0194f0', document.baseURI).href);
// the song comes ready-made (AAC packets), so no phone has to encode sound; without it the film is silent
let song = null;
try { const r = await fetch('assets/card-song.bin?v=7baae81c'); if (r.ok) { const b = await r.arrayBuffer(), v = new DataView(b), n = v.getUint16(0, true); let o = 2 + n * 2; song = []; for (let i = 0; i < n; i++) { const s = v.getUint16(2 + i * 2, true); song.push(new Uint8Array(b, o, s)); o += s; } } } catch (e) {}
const target = new ArrayBufferTarget(), mux = new Muxer({ target, video: { codec: kind, width: W, height: H, frameRate: FPS }, ...(song ? { audio: { codec: 'aac', numberOfChannels: 2, sampleRate: 44100 } } : {}), fastStart: 'in-memory' });
let sung = 0; const TICK = 1024e6 / 44100;
const sing = (to) => { while (song && sung < song.length && sung * TICK <= to) { mux.addAudioChunkRaw(song[sung], 'key', Math.round(sung * TICK), Math.round(TICK), sung ? undefined : { decoderConfig: { codec: 'mp4a.40.2', numberOfChannels: 2, sampleRate: 44100, description: new Uint8Array([0x12, 0x10]) } }); sung++; } };
let bad = null;
const enc = new VideoEncoder({ output: (c, m) => mux.addVideoChunk(c, m), error: (e) => { bad = e; } });
enc.configure(cfg);
const t0 = performance.now(), nap = (ms) => new Promise((r) => setTimeout(r, ms));
let slip = 0;
for (let i = 0; i < N; i++) {
if (bad) throw bad;
if (gone()) { enc.close(); return null; }
p.draw(i / FPS);
const f = new VideoFrame(p.c, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
enc.encode(f, { keyFrame: i % 60 === 0 }); f.close(); sing(i * 1e6 / FPS);
if (i % 6 === 0) tell(Math.round(i / N * 100));
// keep to real time, so the clouds behind move at their own speed
const late = performance.now() - t0 - slip - (i + 1) * 1000 / FPS; if (late > 0) slip += late;
await nap(Math.max(0, -late)); while (enc.encodeQueueSize > 6 && !bad) await nap(8);
}
await enc.flush(); if (bad) throw bad; sing(1e9); enc.close(); mux.finalize();
return new File([target.buffer], 'campus-rewind-2026.mp4', { type: 'video/mp4' });
}
window.rewindCard = film;
})();
