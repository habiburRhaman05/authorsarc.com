/*
 * Print-ready ISBN barcodes (EAN-13) with an optional price beside them (EAN-5). Everything happens in the browser.
 * One module, the thinnest bar, is 4 units = 0.33 mm: the standard size at 100%.
 */
const A = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011']
const B = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111']
const C = ['1110010', '1100110', '1101100', '1000010', '1011100', '1001110', '1010000', '1000100', '1001000', '1110100']
const PARITY13 = ['AAAAAA', 'AABABB', 'AABBAB', 'AABBBA', 'ABAABB', 'ABBAAB', 'ABBBAA', 'ABABAB', 'ABABBA', 'ABBABA']
const PARITY5 = ['BBAAA', 'BABAA', 'BAABA', 'BAAAB', 'ABBAA', 'AABBA', 'AAABB', 'ABABA', 'ABAAB', 'AABAB']
const SETS = { A, B }

/** The first digit of the price code says which currency it is. */
const PREFIX = { USD: '5', GBP: '0', CAD: '6', AUD: '3', NZD: '4' }
export const CURRENCIES = Object.keys(PREFIX)

const UNIT = 4
const MM = 0.33
const DPI = Math.round((UNIT * 25.4) / MM)
const [LEFT, RIGHT, GAP] = [11, 10, 9] // the white margins a scanner needs, in modules
const [TOP, BAR, GUARD, BOTTOM] = [60, 276, 20, 24]

const weigh = (digits, odd, even) => [...digits].reduce((sum, n, i) => sum + n * (i % 2 ? even : odd), 0)
const checkDigit = (first12) => (10 - (weigh(first12, 1, 3) % 10)) % 10

/** { digits, formatted } of an ISBN as it was typed; an ISBN-10 becomes its ISBN-13. Throws a message for the author. */
export function parseIsbn(raw) {
  const typed = raw.trim().replace(/^isbn(?:-1[03](?!\d))?[\s:-]*/i, '')
  if (!/^[\d\s-]+[xX]?$/.test(typed)) throw new Error('An ISBN has only digits, spaces and hyphens.')
  const short = typed.replace(/[\s-]/g, '').toUpperCase()
  if (short.length === 10) {
    const sum = [...short].reduce((s, n, i) => s + (n === 'X' ? 10 : +n) * (10 - i), 0)
    if (sum % 11) throw new Error('One of the digits is wrong. Please compare it with your ISBN.')
    const first = '978' + short.slice(0, 9)
    const last = checkDigit(first)
    const start = typed.replace(/[\s-]*[\dxX]$/, '').replace(/\s+/g, '-')
    return { digits: first + last, formatted: /-/.test(start) ? `978-${start}-${last}` : first + last }
  }
  if (!/^\d{13}$/.test(short)) throw new Error(`An ISBN has 13 digits, this one has ${short.length}.`)
  if (!/^97[89]/.test(short)) throw new Error('An ISBN starts with 978 or 979.')
  if (checkDigit(short.slice(0, 12)) !== +short[12]) throw new Error('One of the digits is wrong. Please compare it with your ISBN.')
  return { digits: short, formatted: typed.replace(/\s+/g, '-') }
}

/** { code, label, tooHigh } of a price, null without one. Throws a message for the author. */
export function parsePrice(raw, currency) {
  const typed = raw.trim().replace(/^[$£]\s*/, '')
  if (!typed) return null
  if (!/^(\d{1,6}(\.\d{0,2})?|\.\d{1,2})$/.test(typed)) throw new Error('Please write the price like 19.95.')
  const cents = Math.round(Number(typed) * 100)
  return { code: PREFIX[currency] + String(Math.min(cents, 9999)).padStart(4, '0'), label: `${currency} ${currency === 'GBP' ? '£' : '$'}${(cents / 100).toFixed(2)}`, tooHigh: cents > 9999 }
}

function isbnBits(d) {
  const parity = PARITY13[+d[0]]
  const half = (from, set) => [...d.slice(from, from + 6)].map((n, i) => set(i)[+n]).join('')
  return `101${half(1, (i) => SETS[parity[i]])}01010${half(7, () => C)}101`
}
function priceBits(d) {
  const parity = PARITY5[weigh(d, 3, 9) % 10]
  return '1011' + [...d].map((n, i) => SETS[parity[i]][+n]).join('01')
}

const label = (x, y, size, content, more = '') => `<text x="${x}" y="${y}" font-size="${size}" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" ${more}>${content}</text>`
/** Bars next to each other are drawn as one, so no hairline shows between them. */
const bars = (bits, start, height) => [...bits.matchAll(/1+/g)].map(({ 0: run, index }) => `<rect x="${(start + index) * UNIT}" y="${TOP}" width="${run.length * UNIT}" height="${height(index)}"/>`).join('')

/** { svg, width, height, mm: [width, height] } from parseIsbn and parsePrice. */
export function drawBarcode({ digits, formatted }, price) {
  const main = isbnBits(digits)
  const extra = price ? priceBits(price.code) : ''
  const end = LEFT + main.length
  const width = (end + (extra ? GAP + extra.length : 0) + RIGHT) * UNIT
  const height = TOP + BAR + GUARD + BOTTOM
  const foot = TOP + BAR + 30
  let body = bars(main, LEFT, (i) => BAR + (i < 3 || (i >= 45 && i < 50) || i >= 92 ? GUARD : 0))
  body += label((LEFT + main.length / 2) * UNIT, 40, 28, `ISBN ${formatted}`, `textLength="${Math.round(main.length * UNIT * 0.95)}" lengthAdjust="spacing"`)
  body += label((LEFT - 5) * UNIT, foot, 32, digits[0])
  for (let i = 0; i < 6; i++) {
    body += label((LEFT + 6.5 + 7 * i) * UNIT, foot, 32, digits[1 + i])
    body += label((LEFT + 53.5 + 7 * i) * UNIT, foot, 32, digits[7 + i])
  }
  if (extra) {
    const middle = (end + GAP + extra.length / 2) * UNIT
    body += bars(extra, end + GAP, () => BAR)
    body += label(middle, 24, 20, price.label)
    body += label(middle, 50, 24, price.code, `textLength="${extra.length * UNIT * 0.8}" lengthAdjust="spacing"`)
  }
  const mm = [width, height].map((units) => (units / UNIT) * MM)
  return { width, height, mm, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${mm[0].toFixed(2)}mm" height="${mm[1].toFixed(2)}mm" viewBox="0 0 ${width} ${height}"><rect width="${width}" height="${height}" fill="#fff"/><g fill="#000">${body}</g></svg>` }
}

/** One unit is exactly one pixel, so every bar keeps a sharp edge. */
async function paint({ svg, width, height }, type) {
  const url = URL.createObjectURL(new Blob([svg.replace(/width="[^"]+" height="[^"]+"/, `width="${width}" height="${height}"`)], { type: 'image/svg+xml' }))
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const canvas = Object.assign(document.createElement('canvas'), { width, height })
    canvas.getContext('2d').drawImage(img, 0, 0)
    const blob = await new Promise((done) => { canvas.toBlob(done, type, 0.95) })
    if (!blob) throw new Error('This browser could not make the picture.')
    return blob
  } finally { URL.revokeObjectURL(url) }
}

function crc32(bytes) {
  let crc = 0xffffffff
  for (const b of bytes) {
    crc ^= b
    for (let k = 0; k < 8; k++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1))
  }
  return (crc ^ 0xffffffff) >>> 0
}

/** Writes the print size into the picture, so it opens at the right size in design programs. */
async function withPrintSize(blob, format) {
  const src = new Uint8Array(await blob.arrayBuffer())
  const view = new DataView(src.buffer)
  if (format === 'jpg') {
    if (String.fromCharCode(...src.slice(6, 10)) !== 'JFIF') return blob
    src[13] = 1
    view.setUint16(14, DPI)
    view.setUint16(16, DPI)
    return new Blob([src], { type: 'image/jpeg' })
  }
  const chunk = new Uint8Array(21) // pHYs, right after the header of a PNG (byte 33)
  const c = new DataView(chunk.buffer)
  c.setUint32(0, 9)
  chunk.set([112, 72, 89, 115], 4)
  c.setUint32(8, Math.round(DPI / 0.0254))
  c.setUint32(12, Math.round(DPI / 0.0254))
  chunk[16] = 1
  c.setUint32(17, crc32(chunk.subarray(4, 17)))
  return new Blob([src.subarray(0, 33), chunk, src.subarray(33)], { type: 'image/png' })
}

/** format: 'png' | 'jpg' | 'svg'. */
export async function downloadBarcode(drawing, { formatted }, format) {
  const blob = format === 'svg' ? new Blob([drawing.svg], { type: 'image/svg+xml' }) : await withPrintSize(await paint(drawing, format === 'jpg' ? 'image/jpeg' : 'image/png'), format)
  const link = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: `ISBN-${formatted}.${format}` })
  document.body.appendChild(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}
