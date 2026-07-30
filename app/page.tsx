import MapContainer from "@/components/map/map-container"
import type { Preset, FeatureStyle } from "@/lib/types"

// Import preset JSON files directly - works in both server and browser environments
import defaultLinePresetJson from "./presets/default-line-preset.json"
import defaultPolygonPresetJson from "./presets/default-polygon-preset.json"
import defaultPolygonRedWithHatchJson from "./presets/default-polygon-red-with-hatch.json"

const presets: Preset[] = [
  {
    name: "Signal line",
    style: defaultLinePresetJson as FeatureStyle,
    isDeletable: false,
  },
  {
    name: "Clear boundary",
    style: defaultPolygonPresetJson as FeatureStyle,
    isDeletable: false,
  },
  {
    name: "Hatched area",
    style: defaultPolygonRedWithHatchJson as FeatureStyle,
    isDeletable: false,
  },
]

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40">
      <div className="relative w-full h-screen">
        <MapContainer serverPresets={presets} />
      </div>
    </main>
  )
}
