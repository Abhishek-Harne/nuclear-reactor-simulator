function mix(a: number, b: number, t: number) {
  return Math.round(a + (b - a) * t)
}

function hexToRgb(hex: string) {
  const n = parseInt(hex.replace('#', ''), 16)
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }
}

function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, '0')).join('')}`
}

/** 0 = cold blue, 0.5 = orange, 1 = bright red/white-hot */
export function heatColor(t: number) {
  const clamped = Math.max(0, Math.min(1, t))
  const blue = hexToRgb('#4aa9ff')
  const orange = hexToRgb('#ff9d3c')
  const red = hexToRgb('#ff3b3b')
  if (clamped < 0.5) {
    const k = clamped / 0.5
    return rgbToHex(mix(blue.r, orange.r, k), mix(blue.g, orange.g, k), mix(blue.b, orange.b, k))
  }
  const k = (clamped - 0.5) / 0.5
  return rgbToHex(mix(orange.r, red.r, k), mix(orange.g, red.g, k), mix(orange.b, red.b, k))
}
