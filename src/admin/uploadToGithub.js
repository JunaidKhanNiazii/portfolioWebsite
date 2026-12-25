import { auth } from '../firebase'

const MAX_BYTES = 4 * 1024 * 1024

/**
 * Uploads an image to GitHub through our own server function (api/upload.js),
 * which holds the GitHub token. Returns the raw.githubusercontent.com URL.
 */
export async function uploadToGithub(file) {
  if (!auth.currentUser) throw new Error('Please log in again.')
  if (file.size > MAX_BYTES) throw new Error('Image is too large (maximum 4 MB).')

  const idToken = await auth.currentUser.getIdToken()
  const res = await fetch(`/api/upload?name=${encodeURIComponent(file.name)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${idToken}`,
      'Content-Type': file.type,
    },
    body: file,
  })

  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.url) {
    throw new Error(data.error || `Image upload failed (${res.status})`)
  }
  return data.url
}
