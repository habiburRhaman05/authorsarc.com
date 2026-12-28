/* Checks and prepares a file in the browser before it is uploaded. */

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif']
export const VIDEO_TYPES = ['video/mp4', 'video/webm']
const MB = 1024 * 1024
const LONGEST = 2400 // enough for a full-width picture on a sharp screen

export const sizeLabel = (bytes) => (bytes < MB ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / MB).toFixed(1)} MB`)

/** Why a file cannot be used, or ''. */
export function fileProblem(file, kinds = ['image', 'video']) {
  const isImage = IMAGE_TYPES.includes(file.type)
  const isVideo = VIDEO_TYPES.includes(file.type)
  if (!(isImage && kinds.includes('image')) && !(isVideo && kinds.includes('video'))) return kinds.includes('video') ? 'Please use a JPG, PNG, WebP, AVIF or GIF picture, or an MP4 or WebM video.' : 'Please use a JPG, PNG, WebP, AVIF or GIF picture.'
  if (isVideo && file.size > 100 * MB) return 'Videos can be up to 100 MB.'
  // A large photo is made smaller first, so only absurd sizes are refused here.
  if (isImage && file.size > (file.type === 'image/gif' ? 10 : 40) * MB) return 'This picture is too large.'
  return ''
}

export const toBlob = (canvas, type = 'image/webp', quality = 0.86) => new Promise((resolve) => canvas.toBlob(resolve, type, quality))

const videoSize = (file) => new Promise((resolve) => {
  const video = document.createElement('video')
  const done = (size) => { URL.revokeObjectURL(video.src); resolve(size) }
  video.preload = 'metadata'
  video.onloadedmetadata = () => done({ width: video.videoWidth, height: video.videoHeight })
  video.onerror = () => done({})
  video.src = URL.createObjectURL(file)
})

/** { file, width, height }: large pictures are made smaller, so pages stay fast. GIFs keep their animation and videos stay as they are. */
export async function prepareFile(file) {
  if (file.type.startsWith('video/')) return { file, ...(await videoSize(file)) }
  const bitmap = await createImageBitmap(file).catch(() => null)
  if (!bitmap) return { file }
  const { width, height } = bitmap
  const scale = Math.min(1, LONGEST / Math.max(width, height))
  if (file.type === 'image/gif' || (scale === 1 && file.size < MB)) { bitmap.close(); return { file, width, height } }
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width * scale)
  canvas.height = Math.round(height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  const blob = await toBlob(canvas)
  if (!blob || (scale === 1 && blob.size >= file.size)) return { file, width, height }
  return { file: new File([blob], file.name, { type: blob.type }), width: canvas.width, height: canvas.height }
}
