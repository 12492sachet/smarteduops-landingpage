// components/sections/CTASection.tsx
export default function CTASection() {
  return (
    <section className="section bg-primary text-white text-center">
      <div className="container py-5">
        <h2>Build the Future of Education with Us</h2>
        <p className="lead">Whether you're a school or an investor — let's talk.</p>
        <a 
          href="mailto:info@smarteduops.com" 
          className="btn btn-light btn-lg mt-3"
        >
          Contact Us
        </a>
      </div>
    </section>
  )
}