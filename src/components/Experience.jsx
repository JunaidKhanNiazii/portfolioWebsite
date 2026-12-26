// Work history shown in the About section, newest first. To add a job, add one entry at the top.
// Dates are 'YYYY-MM'. Leave out `end` for a current job: it shows "Present" and its length keeps counting.
const JOBS = [
  {
    role: 'Junior Full-Stack Developer',
    company: 'AXIS Cyber Technology, Lahore',
    start: '2026-10',
    points: [
      'Implement and configure SchoolOS, a multi-school ITSM platform, around each school’s workflows.',
      'Built JavaScript web crawlers that add knowledge-base content for the AI assistant.',
      'Deploy and maintain the app on AWS with GitHub Actions CI/CD.',
      'Own system testing with Playwright, k6 and Postman.',
    ],
  },
  {
    role: 'AI Engineer Intern (LLM & RAG)',
    company: 'Solutions Wave, Lahore',
    start: '2026-07', end: '2026-09',
    points: ['Built LLM features and RAG pipelines for a production AI Copilot using the OpenAI and Claude APIs.'],
  },
  {
    role: 'Backend & AI Developer Intern',
    company: 'Circular Byte Pvt. Ltd., Rawalpindi',
    start: '2025-07', end: '2025-09',
    points: ['Designed REST APIs and built LLM and RAG apps with vector databases to automate documents.'],
  },
  {
    role: 'Full-Stack Web Developer Intern',
    company: 'T4Tutorials, Mianwali',
    start: '2024-03', end: '2024-09',
    points: ['Built responsive React interfaces with Node.js, Express.js and MySQL backends.'],
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const monthLabel = (ym) => {
  const [year, month] = ym.split('-').map(Number)
  return `${MONTHS[month - 1]} ${year}`
}

// Counts the first and last month, as LinkedIn does: Jul to Sep is 3 months.
function jobLength({ start, end }) {
  const now = new Date()
  const [y1, m1] = start.split('-').map(Number)
  const [y2, m2] = end ? end.split('-').map(Number) : [now.getFullYear(), now.getMonth() + 1]
  const total  = Math.max(1, (y2 - y1) * 12 + (m2 - m1) + 1)
  const years  = Math.floor(total / 12)
  const months = total % 12
  return [
    years  && `${years} ${years === 1 ? 'year' : 'years'}`,
    months && `${months} ${months === 1 ? 'month' : 'months'}`,
  ].filter(Boolean).join(' ')
}

export default function Experience({ t }) {
  return (
    <div style={{ marginTop: '4rem' }}>
      <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, color: t.heading, margin: '0 0 2rem', textAlign: 'center' }}>Work Experience</h2>
      <ol style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {JOBS.map(job => (
          <li key={job.company} className="exp-row" style={{ borderTop: `1px solid ${t.border}`, padding: '1.5rem 0' }}>
            <p style={{ margin: 0, color: t.body, fontSize: '0.95rem', lineHeight: 1.7 }}>
              {monthLabel(job.start)} – {job.end ? monthLabel(job.end) : 'Present'}
              <br />{jobLength(job)}
            </p>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 700, color: t.heading, lineHeight: 1.4 }}>{job.role}</h3>
              <p style={{ margin: '0.15rem 0 0.75rem', color: t.subheading, fontSize: '0.95rem', fontWeight: 500 }}>{job.company}</p>
              <ul style={{ listStyle: 'disc', margin: 0, paddingLeft: '1.1rem', color: t.body, fontSize: '0.97rem', lineHeight: 1.7, maxWidth: '65ch' }}>
                {job.points.map(point => <li key={point}>{point}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <style>{`
        .exp-row { display: grid; gap: 0.35rem; }
        @media (min-width: 768px) { .exp-row { grid-template-columns: 14rem 1fr; gap: 2rem; } }
      `}</style>
    </div>
  )
}
