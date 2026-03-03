import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function KnotScene() {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const W = el.clientWidth
    const H = el.clientHeight

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(W, H)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.2
    el.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 100)
    camera.position.set(0, 0, 5)

    const hemi = new THREE.HemisphereLight(0x888899, 0x222233, 0.6)
    scene.add(hemi)

    const spot = new THREE.SpotLight(0xffffff, 3, 20, Math.PI / 6, 0.5, 1)
    spot.position.set(3, 5, 4)
    scene.add(spot)

    const fillLight = new THREE.DirectionalLight(0x9999cc, 0.4)
    fillLight.position.set(-4, -2, 2)
    scene.add(fillLight)

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.8)
    rimLight.position.set(0, -4, -3)
    scene.add(rimLight)

    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 1,
      roughness: 0.08,
      envMapIntensity: 1,
    })

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envScene = new THREE.RoomEnvironment()
    const envTexture = pmrem.fromScene(envScene, 0.04).texture
    scene.environment = envTexture
    mat.envMap = envTexture

    const geo = new THREE.TorusKnotGeometry(1, 0.32, 200, 32, 2, 3)
    const knot = new THREE.Mesh(geo, mat)
    scene.add(knot)

    const mouseY = { value: 0 }
    const onMouse = (e) => {
      mouseY.value = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMouse)

    let animId
    let t = 0
    const animate = () => {
      animId = requestAnimationFrame(animate)
      t += 0.004
      knot.rotation.x = t * 0.4 + mouseY.value * 0.3
      knot.rotation.y = t * 0.6
      renderer.render(scene, camera)
    }
    animate()

    const onResize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouse)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}
    />
  )
}
