// components/sections/TractionSection.tsx
export default function TractionSection() {
  return (
    <section id="demo" className="section">
      <div className="container text-center" data-aos="fade-up">
        <h2 className="mb-4">Already Live in Production</h2>
        <p className="lead mb-4">Not an idea — a running system used daily by a real school.</p>
        <a 
          href="https://smarteduops.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn btn-success btn-lg"
        >
          Visit Live Deployment →
        </a>
        <p className="mt-3 text-muted">Platform URL: https://smarteduops.com</p>
      </div>
    </section>
  )
}