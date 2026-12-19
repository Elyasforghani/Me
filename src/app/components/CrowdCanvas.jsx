'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * GSAP OpenPeeps walking crowd canvas.
 * Adapted from Skiper 39 Canvas_Landing_004 (https://www.openpeeps.com/ illustrations).
 */
export function CrowdCanvas({
  src = '/images/crowd-peeps.png',
  rows = 15,
  cols = 7,
  className = '',
}) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const randomRange = (min, max) => min + Math.random() * (max - min)
    const randomIndex = (array) => (randomRange(0, array.length) | 0)
    const removeFromArray = (array, i) => array.splice(i, 1)[0]
    const removeItemFromArray = (array, item) => {
      const idx = array.indexOf(item)
      if (idx !== -1) removeFromArray(array, idx)
    }
    const removeRandomFromArray = (array) =>
      removeFromArray(array, randomIndex(array))

    const stage = { width: 0, height: 0, peepScale: 1 }
    const allPeeps = []
    const availablePeeps = []
    const crowd = []

    let isDestroyed = false
    let isLoaded = false
    let isVisible = true
    let tickerAttached = false

    const resetPeep = (peep) => {
      const direction = Math.random() > 0.5 ? 1 : -1
      const drawW = peep.width * stage.peepScale
      const drawH = peep.height * stage.peepScale
      const offsetY =
        stage.height * 0.14 -
        stage.height * 0.28 * gsap.parseEase('power2.in')(Math.random())
      const startY = stage.height - drawH + offsetY

      let startX
      let endX
      if (direction === 1) {
        startX = -drawW
        endX = stage.width + drawW * 0.25
        peep.scaleX = 1
      } else {
        startX = stage.width + drawW
        endX = -drawW * 1.25
        peep.scaleX = -1
      }

      peep.x = startX
      peep.y = startY
      peep.anchorY = startY

      return { startX, startY, endX, drawH }
    }

    const normalWalk = (peep, props) => {
      const { startY, endX, drawH } = props
      const xDuration = Math.max(8, (stage.width / 1200) * 11)
      const yDuration = 0.28
      const bounce = Math.max(4, Math.min(10, drawH * 0.045))

      const tl = gsap.timeline()
      tl.timeScale(randomRange(0.55, 1.45))
      tl.to(
        peep,
        {
          duration: xDuration,
          x: endX,
          ease: 'none',
        },
        0
      )
      tl.to(
        peep,
        {
          duration: yDuration,
          repeat: Math.floor(xDuration / yDuration),
          yoyo: true,
          y: startY - bounce,
          ease: 'sine.inOut',
        },
        0
      )

      return tl
    }

    const createPeep = (image, rect) => {
      const peep = {
        image,
        rect,
        width: rect[2],
        height: rect[3],
        x: 0,
        y: 0,
        anchorY: 0,
        scaleX: 1,
        walk: null,
        render(context) {
          const drawW = peep.width * stage.peepScale
          const drawH = peep.height * stage.peepScale
          context.save()
          context.translate(peep.x, peep.y)
          context.scale(peep.scaleX, 1)
          context.drawImage(
            peep.image,
            peep.rect[0],
            peep.rect[1],
            peep.rect[2],
            peep.rect[3],
            0,
            0,
            drawW,
            drawH
          )
          context.restore()
        },
      }
      return peep
    }

    const addPeepToCrowd = () => {
      if (availablePeeps.length === 0) return null
      const peep = removeRandomFromArray(availablePeeps)
      const props = resetPeep(peep)
      const walk = normalWalk(peep, props).eventCallback('onComplete', () => {
        if (isDestroyed) return
        removePeepFromCrowd(peep)
        const next = addPeepToCrowd()
        if (next && !isVisible && !prefersReducedMotion) {
          next.walk.pause()
        }
      })

      peep.walk = walk
      crowd.push(peep)
      crowd.sort((a, b) => a.anchorY - b.anchorY)
      return peep
    }

    const removePeepFromCrowd = (peep) => {
      removeItemFromArray(crowd, peep)
      availablePeeps.push(peep)
    }

    const render = () => {
      if (isDestroyed || !stage.width || !stage.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.save()
      ctx.scale(dpr, dpr)
      for (let i = 0; i < crowd.length; i++) {
        crowd[i].render(ctx)
      }
      ctx.restore()
    }

    const syncTicker = () => {
      if (prefersReducedMotion || !isLoaded) {
        if (tickerAttached) {
          gsap.ticker.remove(render)
          tickerAttached = false
        }
        return
      }

      if (isVisible) {
        if (!tickerAttached) {
          gsap.ticker.add(render)
          tickerAttached = true
        }
        for (let i = 0; i < crowd.length; i++) {
          crowd[i].walk?.resume()
        }
      } else {
        if (tickerAttached) {
          gsap.ticker.remove(render)
          tickerAttached = false
        }
        for (let i = 0; i < crowd.length; i++) {
          crowd[i].walk?.pause()
        }
      }
    }

    const initCrowd = () => {
      // Keep the crowd airy on narrow mobile viewports and lush on wide desktop screens
      const targetCount = Math.max(
        12,
        Math.min(allPeeps.length, Math.round((stage.width / 1440) * allPeeps.length))
      )
      for (let i = 0; i < targetCount; i++) {
        const peep = addPeepToCrowd()
        if (peep && peep.walk) {
          peep.walk.progress(Math.random())
          if (prefersReducedMotion || !isVisible) {
            peep.walk.pause()
          }
        }
      }
      render()
    }

    const killCrowd = () => {
      for (let i = 0; i < crowd.length; i++) {
        if (crowd[i].walk) {
          crowd[i].walk.kill()
          crowd[i].walk = null
        }
      }
      crowd.length = 0
      availablePeeps.length = 0
    }

    const resize = () => {
      if (isDestroyed || !isLoaded || !canvas) return
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (!width || !height) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      stage.width = width
      stage.height = height
      const rectHeight = allPeeps[0]?.height || 200
      // Scale peeps compactly on mobile so they walk cleanly below ELYAS®
      const heightRatio = width < 640 ? 0.56 : 0.72
      stage.peepScale = Math.min(0.82, Math.max(0.32, (height * heightRatio) / rectHeight))

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)

      killCrowd()
      availablePeeps.push(...allPeeps)
      initCrowd()
      syncTicker()
    }

    const img = document.createElement('img')
    img.onload = () => {
      if (isDestroyed) return
      const { naturalWidth, naturalHeight } = img
      if (!naturalWidth || !naturalHeight) return

      const rectWidth = naturalWidth / rows
      const rectHeight = naturalHeight / cols
      const total = rows * cols

      for (let i = 0; i < total; i++) {
        allPeeps.push(
          createPeep(img, [
            (i % rows) * rectWidth,
            ((i / rows) | 0) * rectHeight,
            rectWidth,
            rectHeight,
          ])
        )
      }

      isLoaded = true
      resize()
    }
    img.src = src

    let resizeTimer = null
    let lastWidth = 0
    let lastHeight = 0
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver((entries) => {
            const entry = entries[0]
            if (!entry) return
            const nextW = Math.round(entry.contentRect.width)
            const nextH = Math.round(entry.contentRect.height)
            if (nextW === lastWidth && nextH === lastHeight) return
            lastWidth = nextW
            lastHeight = nextH
            if (resizeTimer) clearTimeout(resizeTimer)
            resizeTimer = setTimeout(resize, 120)
          })
        : null

    if (resizeObserver) {
      resizeObserver.observe(canvas)
    }

    const intersectionObserver =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0]
              if (!entry) return
              isVisible = entry.isIntersecting
              syncTicker()
            },
            { threshold: 0.01 }
          )
        : null

    if (intersectionObserver) {
      intersectionObserver.observe(canvas)
    }

    return () => {
      isDestroyed = true
      img.onload = null
      if (resizeTimer) clearTimeout(resizeTimer)
      if (resizeObserver) resizeObserver.disconnect()
      if (intersectionObserver) intersectionObserver.disconnect()
      if (tickerAttached) {
        gsap.ticker.remove(render)
        tickerAttached = false
      }
      killCrowd()
    }
  }, [src, rows, cols])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`block w-full h-full pointer-events-none select-none ${className}`}
    />
  )
}

export default CrowdCanvas
