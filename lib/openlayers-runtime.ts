import Feature from "ol/Feature.js"
import Map from "ol/Map.js"
import { unByKey } from "ol/Observable.js"
import View from "ol/View.js"
import { click, pointerMove, shiftKeyOnly } from "ol/events/condition.js"
import { getCenter } from "ol/extent.js"
import GeoJSON from "ol/format/GeoJSON.js"
import LineString from "ol/geom/LineString.js"
import MultiPoint from "ol/geom/MultiPoint.js"
import Point from "ol/geom/Point.js"
import DragBox from "ol/interaction/DragBox.js"
import Draw from "ol/interaction/Draw.js"
import Modify from "ol/interaction/Modify.js"
import Select from "ol/interaction/Select.js"
import Translate from "ol/interaction/Translate.js"
import TileLayer from "ol/layer/Tile.js"
import VectorLayer from "ol/layer/Vector.js"
import { fromLonLat, toLonLat } from "ol/proj.js"
import OSM from "ol/source/OSM.js"
import VectorSource from "ol/source/Vector.js"
import CircleStyle from "ol/style/Circle.js"
import Fill from "ol/style/Fill.js"
import Icon from "ol/style/Icon.js"
import Stroke from "ol/style/Stroke.js"
import Style from "ol/style/Style.js"
import { getUid } from "ol/util.js"
import { ol_coordinate_offsetCoords as offsetCoords } from "ol-ext/geom/GeomUtils.js"
import Offset from "ol-ext/interaction/Offset.js"
import Transform from "ol-ext/interaction/Transform.js"
import UndoRedo from "ol-ext/interaction/UndoRedo.js"
import FillPattern from "ol-ext/style/FillPattern.js"

export const openLayersRuntime = {
  Feature,
  Map,
  Observable: { unByKey },
  View,
  coordinate: { offsetCoords },
  events: {
    condition: { click, pointerMove, shiftKeyOnly },
  },
  extent: { getCenter },
  format: { GeoJSON },
  geom: { LineString, MultiPoint, Point },
  interaction: {
    DragBox,
    Draw,
    Modify,
    Offset,
    Select,
    Transform,
    Translate,
    UndoRedo,
  },
  layer: {
    Tile: TileLayer,
    Vector: VectorLayer,
  },
  proj: { fromLonLat, toLonLat },
  source: { OSM, Vector: VectorSource },
  style: {
    Circle: CircleStyle,
    Fill,
    FillPattern,
    Icon,
    Stroke,
    Style,
  },
  util: { getUid },
}

export type OpenLayersRuntime = typeof openLayersRuntime

declare global {
  interface Window {
    ol: OpenLayersRuntime
  }
}
