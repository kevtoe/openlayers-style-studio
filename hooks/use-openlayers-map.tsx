"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { openLayersRuntime } from "@/lib/openlayers-runtime"
import { createStyleFunction } from "@/lib/style-manager"
import type { FeatureStyle, ZoomSettings } from "@/lib/types"

export function useOpenLayersMap(
  featureStyles: React.MutableRefObject<Map<string, FeatureStyle>>,
  zoomSettings: ZoomSettings,
  layerOrderMapRef?: React.MutableRefObject<Map<string, number>>,
) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)
  const vectorSource = useRef<any>(null)
  const vectorLayer = useRef<any>(null)
  const handleSource = useRef<any>(null)
  const baseLayer = useRef<any>(null)
  const [scriptsLoaded, setScriptsLoaded] = useState(false)

  const styleFunction = useMemo(
    () =>
      createStyleFunction(
        featureStyles,
        zoomSettings,
        layerOrderMapRef ?? { current: new Map() },
      ),
    [featureStyles, layerOrderMapRef, zoomSettings],
  )

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return

    const ol = openLayersRuntime
    window.ol = ol

    vectorSource.current = new ol.source.Vector()
    vectorLayer.current = new ol.layer.Vector({
      source: vectorSource.current,
      style: styleFunction,
    })

    handleSource.current = new ol.source.Vector()
    const moveIconSvg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l-3 3 3 3"/><path d="M9 5l3-3 3 3"/><path d="M15 19l-3 3-3-3"/><path d="M19 9l3 3-3 3"/><path d="M2 12h20"/><path d="M12 2v20"/></svg>'
    const handleStyle = new ol.style.Style({
      image: new ol.style.Icon({
        src: `data:image/svg+xml;utf8,${encodeURIComponent(moveIconSvg)}`,
        color: "black",
      }),
    })
    const handleLayer = new ol.layer.Vector({
      source: handleSource.current,
      style: handleStyle,
      zIndex: 10_000,
    })

    baseLayer.current = new ol.layer.Tile({ source: new ol.source.OSM() })
    mapInstance.current = new ol.Map({
      target: mapRef.current,
      layers: [baseLayer.current, vectorLayer.current, handleLayer],
      view: new ol.View({
        center: ol.proj.fromLonLat([144.9631, -37.8136]),
        zoom: zoomSettings.defaultZoom,
      }),
    })
    setScriptsLoaded(true)

    return () => {
      mapInstance.current?.setTarget(undefined)
      mapInstance.current = null
      setScriptsLoaded(false)
    }
  }, [styleFunction, zoomSettings.defaultZoom])

  useEffect(() => {
    if (vectorLayer.current && vectorSource.current) {
      vectorLayer.current.setStyle(styleFunction)
      vectorSource.current.changed()
    }
  }, [styleFunction])

  useEffect(() => {
    mapInstance.current?.getView()?.setZoom(zoomSettings.defaultZoom)
  }, [zoomSettings.defaultZoom])

  return {
    mapRef,
    mapInstance,
    vectorSource,
    vectorLayer,
    handleSource,
    baseLayer,
    scriptsLoaded,
  }
}
