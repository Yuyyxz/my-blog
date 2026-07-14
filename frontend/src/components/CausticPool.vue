<template>
  <div class="caustic-wrapper">
    <!-- CSS背景 - 永远可见 -->
    <div class="css-bg"></div>
    <!-- WebGL画布 - 成功后才显示 -->
    <canvas ref="canvasRef" class="caustic-canvas" :class="{ active: webglActive }" @click="handleClick"></canvas>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const canvasRef = ref(null)
const webglActive = ref(false)
let gl = null
let program = null
let animationId = null
let startTime = Date.now()
let ripples = []
let mousePos = { x: 0.5, y: 0.5 }
let scrollY = 0

const vertSrc = `#version 300 es
in vec2 a_position;
void main() { gl_Position = vec4(a_position, 0.0, 1.0); }`

const fragSrc = `#version 300 es
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_mouse;
uniform float u_scroll;
uniform vec2 u_ripples[10];
uniform float u_rippleTimes[10];
uniform int u_rippleCount;
out vec4 fragColor;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
               mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.0; a *= 0.5; }
    return v;
}
void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    float aspect = u_resolution.x / u_resolution.y;
    vec2 p = vec2(uv.x * aspect, uv.y) * 2.0;
    p.y -= u_scroll * 0.2;
    float t = u_time * 0.2;
    vec2 q = vec2(fbm(p + t), fbm(p + vec2(5.2, 1.3) + t));
    vec2 r = vec2(fbm(p + 2.0 * q + t), fbm(p + 2.0 * q + vec2(8.3, 2.8) + t));
    float c = smoothstep(0.05, 0.5, fbm(p + 2.0 * r));
    c += smoothstep(0.15, 0.55, fbm(p * 1.5 + r)) * 0.4;
    for (int i = 0; i < 10; i++) {
        if (i >= u_rippleCount) break;
        float rt = u_time - u_rippleTimes[i];
        if (rt > 0.0 && rt < 3.0) {
            float d = distance(uv, u_ripples[i]);
            c += (sin(d * 25.0 - rt * 5.0) * 0.5 + 0.5) *
                 smoothstep(0.0, 0.15, d) * smoothstep(0.5, 0.15, d) *
                 (1.0 - rt * 0.33) * 0.15;
        }
    }
    c = clamp(c, 0.0, 1.0);
    float cycle = sin(u_time * 0.05) * 0.5 + 0.5;
    vec3 col = mix(vec3(0.05, 0.12, 0.20), vec3(0.10, 0.06, 0.18), cycle);
    col = mix(col, mix(vec3(0.10, 0.30, 0.40), vec3(0.18, 0.15, 0.35), cycle), smoothstep(0.1, 0.35, c));
    col = mix(col, mix(vec3(0.20, 0.55, 0.60), vec3(0.35, 0.30, 0.65), cycle), smoothstep(0.35, 0.6, c));
    col = mix(col, mix(vec3(0.40, 0.80, 0.75), vec3(0.60, 0.55, 0.90), cycle), smoothstep(0.6, 0.85, c));
    col = mix(col, mix(vec3(0.65, 0.95, 0.90), vec3(0.85, 0.80, 1.0), cycle), smoothstep(0.85, 0.98, c));
    col *= 1.3;
    col *= 0.5 + uv.y * 0.6;
    float vig = 1.0 - smoothstep(0.3, 0.9, length(uv - 0.5) * 0.6);
    col = mix(col * 0.4, col, vig);
    col = max(col, vec3(0.03, 0.06, 0.10));
    fragColor = vec4(col, 1.0);
}`

function createShader(gl, type, src) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.error('Shader:', gl.getShaderInfoLog(s))
        gl.deleteShader(s); return null
    }
    return s
}

function initWebGL() {
    const canvas = canvasRef.value
    try { gl = canvas.getContext('webgl2', { antialias: false, alpha: false }) }
    catch (e) { console.error('WebGL2 error:', e); return false }
    if (!gl) { console.error('No WebGL2'); return false }

    const vs = createShader(gl, gl.VERTEX_SHADER, vertSrc)
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fragSrc)
    if (!vs || !fs) return false

    program = gl.createProgram()
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('Link:', gl.getProgramInfoLog(program)); return false
    }

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'a_position')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    console.log('WebGL2 ready')
    return true
}

function resize() {
    const c = canvasRef.value
    const dpr = Math.min(window.devicePixelRatio, 2)
    c.width = c.clientWidth * dpr
    c.height = c.clientHeight * dpr
    if (gl) gl.viewport(0, 0, c.width, c.height)
}

function render() {
    if (!gl || !program) return
    const t = (Date.now() - startTime) / 1000
    const c = canvasRef.value
    gl.useProgram(program)
    gl.uniform2f(gl.getUniformLocation(program, 'u_resolution'), c.width, c.height)
    gl.uniform1f(gl.getUniformLocation(program, 'u_time'), t)
    gl.uniform2f(gl.getUniformLocation(program, 'u_mouse'), mousePos.x, mousePos.y)
    gl.uniform1f(gl.getUniformLocation(program, 'u_scroll'), scrollY * 0.001)
    const rc = Math.min(ripples.length, 10)
    gl.uniform1i(gl.getUniformLocation(program, 'u_rippleCount'), rc)
    const rp = [], rt = []
    for (let i = 0; i < 10; i++) {
        if (i < rc) { rp.push(ripples[i].x, ripples[i].y); rt.push(ripples[i].time) }
        else { rp.push(0, 0); rt.push(0) }
    }
    gl.uniform2fv(gl.getUniformLocation(program, 'u_ripples'), new Float32Array(rp))
    gl.uniform1fv(gl.getUniformLocation(program, 'u_rippleTimes'), new Float32Array(rt))
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    ripples = ripples.filter(r => t - r.time < 3)
    animationId = requestAnimationFrame(render)
}

function handleClick(e) {
    const rect = canvasRef.value.getBoundingClientRect()
    ripples.push({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
        time: (Date.now() - startTime) / 1000
    })
}

function handleMouseMove(e) {
    const rect = canvasRef.value.getBoundingClientRect()
    mousePos.x = (e.clientX - rect.left) / rect.width
    mousePos.y = (e.clientY - rect.top) / rect.height
}

function handleScroll() { scrollY = window.scrollY }

onMounted(() => {
    if (initWebGL()) {
        webglActive.value = true
        resize()
        render()
        window.addEventListener('resize', resize)
        window.addEventListener('mousemove', handleMouseMove, { passive: true })
        window.addEventListener('scroll', handleScroll, { passive: true })
    }
})
onUnmounted(() => {
    if (animationId) cancelAnimationFrame(animationId)
    window.removeEventListener('resize', resize)
    window.removeEventListener('mousemove', handleMouseMove)
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.caustic-wrapper {
    position: fixed;
    inset: 0;
    z-index: -1;
    overflow: hidden;
}

.css-bg {
    position: absolute;
    inset: 0;
    background:
        radial-gradient(ellipse at 30% 40%, rgba(6, 148, 100, 0.25) 0%, transparent 60%),
        radial-gradient(ellipse at 70% 60%, rgba(8, 110, 130, 0.20) 0%, transparent 50%),
        radial-gradient(ellipse at 50% 80%, rgba(10, 60, 120, 0.15) 0%, transparent 50%),
        linear-gradient(170deg, #041020 0%, #0a1a30 30%, #061828 60%, #030c18 100%);
    animation: cssPulse 10s ease-in-out infinite alternate;
}

@keyframes cssPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.85; }
}

.caustic-canvas {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    transition: opacity 0.3s ease;
}

.caustic-canvas.active {
    opacity: 1;
}
</style>
