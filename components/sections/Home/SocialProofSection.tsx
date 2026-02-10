// components/sections/Home/SocialProofSection.tsx
'use client'

export default function SocialProofSection() {
  return (
    <section className="social-proof section py-5">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-12 text-center text-lg-start mb-4 mb-lg-0">
            <h3 className="ct-heading-title mb-0 fw-bold" style={{ color: 'var(--heading-color)' }}>
              Join over +15,000 happy clients!
            </h3>
          </div>
          <div className="col-lg-7">
            <div className="ct-clients-list-inner d-flex flex-wrap align-items-center justify-content-center justify-content-lg-end gap-4">
              {['h2-client1', 'h2-client2', 'h2-client3', 'h2-client4', 'h2-client5'].map((name, i) => (
                <div key={i} className="ct-client--image img-hover-active">
                  <img src={`/assets/myschool/uploads/2021/11/${name}.png`} alt="Client" className="ct-client--imgmain" style={{ maxHeight: 44, width: 'auto', objectFit: 'contain', filter: 'grayscale(1) opacity(0.8)' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
