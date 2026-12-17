import '@maplibre/maplibre-gl-leaflet'
import L from 'leaflet'
import { useTheme } from 'next-themes'
import { useEffect } from 'react'
import { useMap } from 'react-leaflet'

export default function TileLayer() {
  const map = useMap()
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    if (resolvedTheme !== 'light' && resolvedTheme !== 'dark') return

    const layer = L.maplibreGL({
      style: `/map-styles/${resolvedTheme}.json`,
    })

    layer.addTo(map)
    map.attributionControl.setPrefix(
      '<a href="https://leafletjs.com">Leaflet</a>',
    )

    return () => {
      layer.remove()
    }
  }, [map, resolvedTheme])

  return null
}
