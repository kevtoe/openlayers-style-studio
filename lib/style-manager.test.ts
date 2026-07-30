import { describe, expect, it } from "vitest"
import { DEFAULT_LINE_STYLE, hexToRgba } from "./style-manager"

describe("style helpers", () => {
  it("converts six-digit and shorthand hex colours", () => {
    expect(hexToRgba("#336699", 0.5)).toBe("rgba(51, 102, 153, 0.5)")
    expect(hexToRgba("#fff", 1)).toBe("rgba(255, 255, 255, 1)")
  })

  it("falls back safely for invalid colours", () => {
    expect(hexToRgba("not-a-colour", 0.25)).toBe("rgba(0,0,0,0.25)")
  })

  it("uses a deterministic identifier for the default line layer", () => {
    expect(DEFAULT_LINE_STYLE.layers[0]?.id).toBe("line-base")
  })
})
