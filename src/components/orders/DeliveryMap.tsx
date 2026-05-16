import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export interface LatLng { lat: number; lng: number }

interface Props {
  userPos: LatLng
  deliveryPos: LatLng
  route: LatLng[]        // full road route from OSRM
  zoom?: number
}

const TILE_SIZE = 256

function latLngToTile(lat: number, lng: number, zoom: number) {
  const n = Math.pow(2, zoom)
  const x = ((lng + 180) / 360) * n
  const latRad = (lat * Math.PI) / 180
  const y = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  return { x, y }
}

function tileToPixel(
  lat: number, lng: number, zoom: number,
  originTileX: number, originTileY: number,
  offsetX: number, offsetY: number
) {
  const t = latLngToTile(lat, lng, zoom)
  return {
    px: (t.x - originTileX) * TILE_SIZE - offsetX,
    py: (t.y - originTileY) * TILE_SIZE - offsetY,
  }
}

export function DeliveryMap({ userPos, deliveryPos, route, zoom = 14 }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 800, h: 400 })
  const [tiles, setTiles] = useState<{ url: string; left: number; top: number }[]>([])
  const [origin, setOrigin] = useState({ originTileX: 0, originTileY: 0, offsetX: 0, offsetY: 0 })

  // Observe container size
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      setSize({ w: Math.max(width, 1), h: Math.max(height, 1) })
    })
    ro.observe(el)
    setSize({ w: el.clientWidth || 800, h: el.clientHeight || 400 })
    return () => ro.disconnect()
  }, [])

  // Recalculate tiles whenever size, deliveryPos, or zoom changes
  useEffect(() => {
    const { w, h } = size
    const centerLat = (userPos.lat + deliveryPos.lat) / 2
    const centerLng = (userPos.lng + deliveryPos.lng) / 2

    const centerTile = latLngToTile(centerLat, centerLng, zoom)
    const originTileX = Math.floor(centerTile.x) - Math.ceil(w / TILE_SIZE / 2)
    const originTileY = Math.floor(centerTile.y) - Math.ceil(h / TILE_SIZE / 2)
    const offsetX = (centerTile.x - originTileX) * TILE_SIZE - w / 2
    const offsetY = (centerTile.y - originTileY) * TILE_SIZE - h / 2

    setOrigin({ originTileX, originTileY, offsetX, offsetY })

    const cols = Math.ceil(w / TILE_SIZE) + 2
    const rows = Math.ceil(h / TILE_SIZE) + 2
    const newTiles: { url: string; left: number; top: number }[] = []
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const tx = originTileX + col
        const ty = originTileY + row
        const sub = ['a', 'b', 'c'][(tx + ty) % 3]
        newTiles.push({
          url: `https://${sub}.basemaps.cartocdn.com/dark_all/${zoom}/${tx}/${ty}.png`,
          left: col * TILE_SIZE - offsetX,
          top: row * TILE_SIZE - offsetY,
        })
      }
    }
    setTiles(newTiles)
  }, [userPos, deliveryPos, zoom, size])

  const { originTileX, originTileY, offsetX, offsetY } = origin

  // Convert positions to pixels
  const toP = (pos: LatLng) => tileToPixel(pos.lat, pos.lng, zoom, originTileX, originTileY, offsetX, offsetY)
  const userPx = toP(userPos)
  const delivPx = toP(deliveryPos)

  // Build SVG polyline for route
  const routePoints = route.map((p) => {
    const { px, py } = tileToPixel(p.lat, p.lng, zoom, originTileX, originTileY, offsetX, offsetY)
    return `${px},${py}`
  }).join(' ')

  return (
    <div ref={containerRef} className="relative w-full h-full overflow-hidden bg-[#0a0a0a]">
      {/* Map tiles */}
      {tiles.map((tile) => (
        <img
          key={tile.url}
          src={tile.url}
          alt=""
          className="absolute select-none pointer-events-none"
          style={{ left: tile.left, top: tile.top, width: TILE_SIZE, height: TILE_SIZE }}
          draggable={false}
        />
      ))}

      {/* SVG layer: route polyline */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 2 }}>
        {/* Route shadow */}
        {route.length > 1 && (
          <polyline
            points={routePoints}
            fill="none"
            stroke="rgba(0,0,0,0.5)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {/* Route line */}
        {route.length > 1 && (
          <polyline
            points={routePoints}
            fill="none"
            stroke="rgba(45,212,191,0.55)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 3"
          />
        )}
        {/* Fallback straight line if no route yet */}
        {route.length === 0 && (
          <line
            x1={delivPx.px} y1={delivPx.py}
            x2={userPx.px} y2={userPx.py}
            stroke="rgba(45,212,191,0.2)"
            strokeWidth="1.5"
            strokeDasharray="5 4"
          />
        )}
      </svg>

      {/* Home marker */}
      <div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ left: userPx.px, top: userPx.py }}
      >
        <div className="w-9 h-9 rounded-full bg-[#111] border-2 border-treatr-teal/60 flex items-center justify-center text-lg shadow-lg shadow-black/50">
          🏠
        </div>
        <div className="absolute inset-0 rounded-full border-2 border-treatr-teal/20 animate-ping" />
      </div>

      {/* Delivery marker — animated along route */}
      <motion.div
        className="absolute z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        animate={{ left: delivPx.px, top: delivPx.py }}
        transition={{ duration: 2.5, ease: 'linear' }}
        style={{ left: delivPx.px, top: delivPx.py }}
      >
        <div className="w-10 h-10 rounded-full bg-[#0E1A1A] border-2 border-treatr-teal flex items-center justify-center text-xl shadow-xl shadow-black/60">
          🛵
        </div>
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D0D0D] to-transparent z-10 pointer-events-none" />
    </div>
  )
}
