export const SIZE = 900

// Both neighbors use the same seam, traced in opposite directions.
function edge(x, y, dx, dy, flat) {
  const end = ' L' + (x + dx) + ' ' + (y + dy)
  if (flat) return end

  const unit = Math.abs(dx || dy)
  const key = (Math.min(x, x + dx) * 7 + Math.min(y, y + dy) * 11) / unit + (dx ? 3 : 0)
  const direction = (key % 4 < 2 ? 1 : -1) * unit
  const center = 0.5 + Math.sign(dx || dy) * ((key % 3) - 1) * 0.07
  const point = (along, depth) => {
    const a = x + (center + along) * dx + (dy ? depth * direction : 0)
    const b = y + (center + along) * dy + (dx ? depth * direction : 0)
    return ' ' + a.toFixed(3) + ' ' + b.toFixed(3)
  }
  return ' L' + point(-0.16, 0)
    + ' C' + point(0.045, 0) + point(-0.21, 0.19) + point(0, 0.19)
    + ' C' + point(0.21, 0.19) + point(-0.045, 0) + point(0.16, 0) + end
}

export function makePieces(n) {
  const side = SIZE / n
  const pad = side * 0.22
  return Array.from({ length: n * n }, (_, id) => {
    const row = Math.floor(id / n)
    const col = id % n
    const x = col * side
    const y = row * side
    const path = 'M' + x + ' ' + y
      + edge(x, y, side, 0, row === 0)
      + edge(x + side, y, 0, side, col === n - 1)
      + edge(x + side, y + side, -side, 0, row === n - 1)
      + edge(x, y + side, 0, -side, col === 0) + ' Z'
    const viewBox = [x - pad, y - pad, side + 2 * pad, side + 2 * pad].join(' ')
    return { id, path, viewBox, position: 'row ' + (row + 1) + ', column ' + (col + 1) }
  })
}

export function shuffle(pieces) {
  const order = pieces.slice()
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}
