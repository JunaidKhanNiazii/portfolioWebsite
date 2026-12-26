// The site logo: a J inside code brackets, with the name beside it.
export default function Logo({ size = 36 }) {
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect width="48" height="48" rx="13" fill="hsl(217, 78%, 47%)" />
        <path d="M11.500 17 5.500 24l6 7M36.500 17l6 7-6 7" stroke="hsl(213, 100%, 84%)" strokeWidth="3.200" />
        <path d="M21.500 13h8v16.500a5.500 5.500 0 0 1-10.800 1.500" stroke="#fff" strokeWidth="5" />
      </svg>
      <span>Junaid <span className="logo-dev">Developer</span></span>
    </span>
  )
}
