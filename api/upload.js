/**
 * POST /api/upload?name=<filename>
 * Body: raw image bytes. Header: Authorization: Bearer <Firebase ID token>.
 *
 * Runs on the server so the GitHub token never reaches the browser.
 * Never give GITHUB_TOKEN a VITE_ prefix: Vite makes those variables public.
 */
const MAX_BYTES = 4 * 1024 * 1024 // Vercel rejects request bodies over 4.5 MB
const IMAGE_TYPES = /^image\/(png|jpeg|gif|webp|avif|svg\+xml)$/
const IMAGE_EXTENSIONS = /\.(png|jpe?g|gif|webp|avif|svg)$/i

const fail = (status, error) => Response.json({ error }, { status })

async function getSignedInEmail(idToken, apiKey) {
  const res = await fetch(
    `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    }
  )
  if (!res.ok) return null
  const data = await res.json()
  return data.users?.[0]?.email?.toLowerCase() ?? null
}

export async function POST(request) {
  const env = globalThis.process.env
  const token = env.GITHUB_TOKEN
  const adminEmail = env.ADMIN_EMAIL?.trim().toLowerCase()
  const apiKey = env.VITE_FIREBASE_API_KEY
  const username = env.VITE_GITHUB_USERNAME
  const repo = env.VITE_GITHUB_REPO

  if (!token || !adminEmail || !apiKey || !username || !repo) {
    console.error('Upload is missing one or more required environment variables')
    return fail(500, 'Image upload is not configured on the server.')
  }

  try {
    const idToken = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1]
    if (!idToken) return fail(401, 'Please log in again.')

    const email = await getSignedInEmail(idToken, apiKey)
    if (!email) return fail(401, 'Please log in again.')
    if (email !== adminEmail) return fail(403, 'This account cannot upload images.')

    const name = new URL(request.url, 'http://localhost').searchParams.get('name') || ''
    const safeName = name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100)
    if (!IMAGE_TYPES.test(request.headers.get('content-type') || '') || !IMAGE_EXTENSIONS.test(safeName)) {
      return fail(415, 'Only PNG, JPG, GIF, WebP, AVIF and SVG images are allowed.')
    }

    const bytes = await request.arrayBuffer()
    if (bytes.byteLength === 0) return fail(400, 'The image is empty.')
    if (bytes.byteLength > MAX_BYTES) return fail(413, 'Image is too large (maximum 4 MB).')

    const path = `public/images/projects/${Date.now()}_${safeName}`
    const res = await fetch(`https://api.github.com/repos/${username}/${repo}/contents/${path}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'portfolio-upload',
      },
      body: JSON.stringify({
        message: `upload project image: ${safeName}`,
        content: globalThis.Buffer.from(bytes).toString('base64'),
      }),
    })
    if (!res.ok) {
      console.error(`GitHub upload failed with status ${res.status}`)
      return fail(502, `GitHub upload failed (${res.status}).`)
    }

    return Response.json({ url: `https://raw.githubusercontent.com/${username}/${repo}/main/${path}` })
  } catch (err) {
    console.error('Upload failed:', err)
    return fail(502, 'Upload failed. Please try again.')
  }
}
