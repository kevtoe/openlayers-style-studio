declare module "ol-ext/geom/GeomUtils.js" {
  export function ol_coordinate_offsetCoords(
    coordinates: number[][],
    offset: number,
  ): number[][]
}

declare module "ol-ext/interaction/Offset.js" {
  const Offset: new (options?: Record<string, unknown>) => any
  export default Offset
}

declare module "ol-ext/interaction/Transform.js" {
  const Transform: new (options?: Record<string, unknown>) => any
  export default Transform
}

declare module "ol-ext/interaction/UndoRedo.js" {
  const UndoRedo: new (options?: Record<string, unknown>) => any
  export default UndoRedo
}

declare module "ol-ext/style/FillPattern.js" {
  const FillPattern: new (options?: Record<string, unknown>) => any
  export default FillPattern
}
