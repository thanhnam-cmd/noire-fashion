import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Studio điện ảnh: mannequin couture (váy satin đen + thân chrome), spotlight thể tích,
 * bụi lơ lửng trong luồng sáng, sàn bóng và đèn quét ngang.
 * setProgress(p) điều khiển cú máy theo tiến trình cuộn (0 → 1).
 */
export function createStudio(container, { getReveal } = {}) {
  const isSmall = window.innerWidth < 768
  const renderer = new THREE.WebGLRenderer({ antialias: !isSmall, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmall ? 1.5 : 1.75))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 0
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x040404)
  scene.fog = new THREE.FogExp2(0x040404, 0.055)

  const pmrem = new THREE.PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.28

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
  camera.position.set(0, 2.2, 12)

  // ---------- Vật liệu ----------
  const chrome = new THREE.MeshPhysicalMaterial({ color: 0xd9d2c3, metalness: 1, roughness: 0.16, clearcoat: 0.6 })
  const satin = new THREE.MeshPhysicalMaterial({
    color: 0x0b0b0c, metalness: 0.35, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.25,
    sheen: 1, sheenColor: new THREE.Color(0xcaa76a), sheenRoughness: 0.35, side: THREE.DoubleSide,
  })
  const gold = new THREE.MeshStandardMaterial({ color: 0xcfae74, metalness: 1, roughness: 0.22 })

  const figure = new THREE.Group()
  scene.add(figure)

  // Váy: lathe + nếp gấp xếp ly dọc theo tà
  const gownProfile = [
    [0.0, 0.16], [1.12, 0.17], [1.08, 0.32], [0.95, 0.62], [0.78, 1.0], [0.6, 1.4],
    [0.43, 1.75], [0.29, 1.98], [0.27, 2.05], [0.31, 2.2], [0.37, 2.36], [0.35, 2.5], [0.24, 2.6],
  ].map(([r, y]) => new THREE.Vector2(r, y))
  const gownGeo = new THREE.LatheGeometry(gownProfile, isSmall ? 96 : 160)
  {
    const pos = gownGeo.attributes.position
    const v = new THREE.Vector3()
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
      const a = Math.atan2(v.z, v.x)
      const fold = Math.max(0, (1.9 - v.y) / 1.9) // càng xuống tà càng nhiều nếp
      const r = Math.hypot(v.x, v.z)
      if (r < 0.001) continue
      const k = 1 + Math.sin(a * 22) * 0.045 * fold + Math.sin(a * 7 + 1.3) * 0.03 * fold
      pos.setXYZ(i, v.x * k, v.y, v.z * k)
    }
    gownGeo.computeVertexNormals()
  }
  const gown = new THREE.Mesh(gownGeo, satin)
  gown.castShadow = true
  gown.receiveShadow = true
  figure.add(gown)

  // Thắt lưng vàng champagne
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.022, 16, 96), gold)
  belt.rotation.x = Math.PI / 2
  belt.position.y = 2.02
  figure.add(belt)

  // Vai, cổ, đầu (chrome)
  const shoulders = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), chrome)
  shoulders.scale.set(0.5, 0.11, 0.2)
  shoulders.position.y = 2.6
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 0.3, 32), chrome)
  neck.position.y = 2.76
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 48, 32), chrome)
  head.scale.set(1, 1.28, 1.05)
  head.position.set(0, 3.04, 0.02)
  ;[shoulders, neck, head].forEach((m) => { m.castShadow = true; figure.add(m) })

  // Cánh tay: ống cong mảnh, một tay chống hông
  const arm = (side) => {
    const s = side
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.46 * s, 2.6, 0),
      new THREE.Vector3(0.6 * s, 2.3, -0.05),
      new THREE.Vector3(s > 0 ? 0.62 : 0.66 * s, 2.05, s > 0 ? 0.1 : -0.02),
      new THREE.Vector3(s > 0 ? 0.36 : 0.7 * s, s > 0 ? 1.98 : 1.72, s > 0 ? 0.16 : 0.08),
    ])
    const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.045, 12, false), chrome)
    m.castShadow = true
    figure.add(m)
  }
  arm(1); arm(-1)

  // Bục trưng bày
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.45, 1.55, 0.16, 96),
    new THREE.MeshStandardMaterial({ color: 0x0d0d0d, metalness: 0.7, roughness: 0.35 }),
  )
  pedestal.position.y = 0.08
  pedestal.receiveShadow = true
  scene.add(pedestal)
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.012, 8, 160), gold)
  rim.rotation.x = Math.PI / 2
  rim.position.y = 0.165
  scene.add(rim)

  // Sàn bóng & phông cyclorama
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.MeshStandardMaterial({ color: 0x080808, metalness: 0.55, roughness: 0.3 }),
  )
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)
  const cyc = new THREE.Mesh(
    new THREE.CylinderGeometry(14, 14, 20, 64, 1, true, Math.PI * 0.6, Math.PI * 0.8),
    new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 1, side: THREE.BackSide }),
  )
  cyc.position.set(0, 10, 2)
  scene.add(cyc)

  // ---------- Ánh sáng ----------
  scene.add(new THREE.HemisphereLight(0x8a8478, 0x000000, 0.15))

  const key = new THREE.SpotLight(0xffe3bd, 0, 30, 0.3, 0.55, 1.2)
  key.position.set(0.4, 10, 2.4)
  key.target.position.set(0, 1.5, 0)
  key.castShadow = true
  key.shadow.mapSize.set(isSmall ? 1024 : 2048, isSmall ? 1024 : 2048)
  key.shadow.bias = -0.0004
  scene.add(key, key.target)

  const rimL = new THREE.SpotLight(0xbfcfff, 0, 25, 0.35, 0.7, 1.4)
  rimL.position.set(-5, 5.5, -4.5)
  rimL.target.position.set(0, 2, 0)
  const rimR = rimL.clone()
  rimR.color = new THREE.Color(0xffd9a8)
  rimR.position.set(5, 5, -4)
  rimR.target = rimL.target
  scene.add(rimL, rimR, rimL.target)

  // Đèn quét ngang (light sweep khi mở màn)
  const sweep = new THREE.SpotLight(0xfff1d8, 0, 20, 0.16, 0.9, 1)
  sweep.position.set(-7, 2.8, 6)
  sweep.target.position.set(-3, 2.2, 0)
  scene.add(sweep, sweep.target)

  // Luồng sáng thể tích (shader cone, additive)
  const coneH = 10
  const volMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { uColor: { value: new THREE.Color(0xffe0b0) }, uIntensity: { value: 0 }, uTime: { value: 0 } },
    vertexShader: /* glsl */`
      varying vec3 vN; varying vec3 vView; varying float vH;
      void main(){
        vH = (position.y + ${(coneH / 2).toFixed(1)}) / ${coneH.toFixed(1)};
        vec4 wp = modelMatrix * vec4(position,1.0);
        vView = normalize(cameraPosition - wp.xyz);
        vN = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */`
      uniform vec3 uColor; uniform float uIntensity; uniform float uTime;
      varying vec3 vN; varying vec3 vView; varying float vH;
      void main(){
        float edge = pow(abs(dot(normalize(vN), normalize(vView))), 2.2);
        float flick = 0.94 + 0.06 * sin(uTime * 7.0 + vH * 9.0);
        float a = edge * mix(0.05, 1.0, vH) * smoothstep(0.0, 0.25, vH) * uIntensity * flick;
        gl_FragColor = vec4(uColor * a, a);
      }`,
  })
  const vol = new THREE.Mesh(new THREE.ConeGeometry(2.4, coneH, 64, 1, true), volMat)
  vol.position.set(0.25, 10 - coneH / 2, 1.6)
  vol.rotation.x = -0.12
  scene.add(vol)

  // Bụi lơ lửng trong luồng sáng
  const dustCount = isSmall ? 350 : 900
  const dustGeo = new THREE.BufferGeometry()
  const dp = new Float32Array(dustCount * 3)
  for (let i = 0; i < dustCount; i++) {
    const y = Math.random() * 7.5
    const r = Math.sqrt(Math.random()) * (0.25 + (1 - y / 9) * 2.0)
    const a = Math.random() * Math.PI * 2
    dp.set([Math.cos(a) * r, y, Math.sin(a) * r + 1.2], i * 3)
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3))
  const dotTex = (() => {
    const c = document.createElement('canvas')
    c.width = c.height = 32
    const g = c.getContext('2d')
    const gr = g.createRadialGradient(16, 16, 0, 16, 16, 16)
    gr.addColorStop(0, 'rgba(255,255,255,1)')
    gr.addColorStop(1, 'rgba(255,255,255,0)')
    g.fillStyle = gr
    g.fillRect(0, 0, 32, 32)
    return new THREE.CanvasTexture(c)
  })()
  const dustMat = new THREE.PointsMaterial({
    size: 0.035, map: dotTex, color: 0xffe6c4, transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  })
  const dust = new THREE.Points(dustGeo, dustMat)
  scene.add(dust)

  // ---------- Trạng thái & vòng lặp ----------
  const state = { progress: 0, reveal: 0, mx: 0, my: 0, active: true, raf: 0, disposed: false }
  const clock = new THREE.Clock()
  const lerp = (a, b, t) => a + (b - a) * t
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
  const lookAt = new THREE.Vector3()

  const resize = () => {
    const w = container.clientWidth || window.innerWidth
    const h = container.clientHeight || window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.fov = w / h < 0.8 ? 42 : 30 // dọc: mở rộng góc để không cắt người mẫu
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(container)
  resize()

  const onMove = (e) => {
    state.mx = (e.clientX / window.innerWidth) * 2 - 1
    state.my = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onMove, { passive: true })

  const tick = () => {
    if (state.disposed) return
    state.raf = requestAnimationFrame(tick)
    if (!state.active) return
    const t = clock.getElapsedTime()
    const p = ease(Math.min(1, state.progress / 0.85))
    const r = getReveal ? getReveal() : state.reveal

    // Cú máy: dolly-in + hạ góc + nghiêng nhẹ theo chuột
    const tx = state.mx * lerp(0.7, 0.25, p)
    camera.position.x += (tx - camera.position.x) * 0.04
    camera.position.y += (lerp(2.3, 2.55, p) - state.my * 0.15 - camera.position.y) * 0.06
    camera.position.z = lerp(12.5, 4.1, p) + (1 - r) * 3
    lookAt.set(0, lerp(1.7, 2.45, p), 0)
    camera.lookAt(lookAt)
    camera.rotation.z = Math.sin(t * 0.3) * 0.003

    figure.rotation.y = Math.sin(t * 0.25) * 0.35 + p * 0.9

    // Ánh sáng mở màn
    key.intensity = 260 * r
    rimL.intensity = rimR.intensity = 90 * r
    volMat.uniforms.uIntensity.value = 0.16 * r * (1 - p * 0.45)
    volMat.uniforms.uTime.value = t
    dustMat.opacity = 0.7 * r
    dust.rotation.y = t * 0.02
    dust.position.y = Math.sin(t * 0.4) * 0.08

    // Đèn quét: một lần khi mở màn, sau đó lặp chậm
    const sw = ((t * 0.18) % 1.6) - 0.3
    sweep.position.x = lerp(-7, 7, sw)
    sweep.target.position.x = lerp(-3, 3, sw)
    sweep.intensity = 160 * r * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, sw))))

    // Cinematic fade cuối cảnh
    const fade = Math.min(1, Math.max(0, (state.progress - 0.82) / 0.18))
    renderer.toneMappingExposure = (0.15 + 0.95 * r) * (1 - fade)

    renderer.render(scene, camera)
  }
  tick()

  return {
    setProgress(p) { state.progress = p },
    setReveal(v) { state.reveal = v },
    get reveal() { return state.reveal },
    setActive(v) { state.active = v },
    dispose() {
      state.disposed = true
      cancelAnimationFrame(state.raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        o.geometry && o.geometry.dispose()
        if (o.material) [].concat(o.material).forEach((m) => m.dispose())
      })
      envTex.dispose(); pmrem.dispose(); dotTex.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
