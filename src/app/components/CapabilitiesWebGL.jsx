'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function CapabilitiesWebGL({ activeIdx = 1 }) {
  const containerRef = useRef(null)
  const targetIdxRef = useRef(activeIdx)

  useEffect(() => {
    targetIdxRef.current = activeIdx
  }, [activeIdx])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      })
    } catch {
      // Gracefully fall back to the CSS radial glow if WebGL is unavailable
      return
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const width = container.clientWidth || 1200
    const height = container.clientHeight || 680

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0, 8.5)

    // Group positioned slightly right to complement the right-hand preview card
    const rig = new THREE.Group()
    rig.position.set(2.1, -0.1, 0)
    scene.add(rig)

    // Subtle low-poly architectural wireframe icosahedron
    const wireGeo = new THREE.IcosahedronGeometry(2.65, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xff5b00,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    rig.add(wireMesh)

    // Inner counter-rotating ring
    const ringGeo = new THREE.TorusKnotGeometry(1.35, 0.04, 72, 8, 2, 3)
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.075,
    })
    const ringMesh = new THREE.Mesh(ringGeo, ringMat)
    rig.add(ringMesh)

    // Ambient particle field (white + vermilion dots)
    const particleCount = 190
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const accentColor = new THREE.Color(0xff5b00)
    const softWhite = new THREE.Color(0xf5f4f0)

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3
      const radius = 3.2 + Math.random() * 5.8
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      positions[i3 + 2] = (Math.random() - 0.5) * 4.5

      const c = Math.random() < 0.28 ? accentColor : softWhite
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    })
    const points = new THREE.Points(particlesGeo, particlesMat)
    scene.add(points)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let idxOffset = targetIdxRef.current * 0.55
    let rafId = 0
    let isVisible = true
    let disposed = false

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      pointer.tx = THREE.MathUtils.clamp(nx, -1, 1)
      pointer.ty = THREE.MathUtils.clamp(ny, -1, 1)
    }

    const parentSection = container.closest('section') || container
    parentSection.addEventListener('pointermove', handlePointerMove, { passive: true })

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return
      const entry = entries[0]
      if (!entry) return
      const w = entry.contentRect.width
      const h = entry.contentRect.height
      if (!w || !h) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      rig.position.x = w < 1024 ? 0 : 2.1
      if (prefersReducedMotion) renderer.render(scene, camera)
    })
    resizeObserver.observe(container)

    const renderFrame = (time) => {
      const t = time * 0.00028
      pointer.x += (pointer.tx - pointer.x) * 0.055
      pointer.y += (pointer.ty - pointer.y) * 0.055
      idxOffset += (targetIdxRef.current * 0.65 - idxOffset) * 0.045

      wireMesh.rotation.y = t + pointer.x * 0.45 + idxOffset
      wireMesh.rotation.x = t * 0.6 + pointer.y * 0.35 + idxOffset * 0.3

      ringMesh.rotation.y = -t * 1.15 + pointer.x * 0.28 - idxOffset * 0.8
      ringMesh.rotation.z = t * 0.45 + pointer.y * 0.2

      points.rotation.y = t * 0.3 + pointer.x * 0.14
      points.rotation.x = pointer.y * 0.1

      camera.position.x = pointer.x * 0.35
      camera.position.y = -pointer.y * 0.22
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    const loop = (time) => {
      if (disposed || !isVisible) return
      renderFrame(time)
      rafId = requestAnimationFrame(loop)
    }

    let io
    if (prefersReducedMotion) {
      renderFrame(0)
    } else {
      io = new IntersectionObserver(
        ([entry]) => {
          isVisible = Boolean(entry?.isIntersecting)
          cancelAnimationFrame(rafId)
          if (isVisible && !disposed) {
            rafId = requestAnimationFrame(loop)
          }
        },
        { threshold: 0.02 }
      )
      io.observe(container)
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(rafId)
      io?.disconnect()
      resizeObserver.disconnect()
      parentSection.removeEventListener('pointermove', handlePointerMove)
      wireGeo.dispose()
      wireMat.dispose()
      ringGeo.dispose()
      ringMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        backgroundImage:
          'radial-gradient(circle at 76% 42%, rgba(255, 91, 0, 0.16) 0%, rgba(13, 13, 13, 0) 54%)',
      }}
    />
  )
}
