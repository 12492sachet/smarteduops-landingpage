// components/sections/TeamSection.tsx
export default function TeamSection() {
  return (
    <section id="team" className="about section bg-light">
      <div className="container" data-aos="fade-up">
        <div className="text-center mb-5">
          <h2>Our Team</h2>
        </div>
        <div className="row justify-content-center">
          <div className="col-md-5 text-center mb-4">
            <div className="p-4">
              <div 
                className="bg-primary text-white rounded-circle mx-auto mb-3" 
                style={{ width: '100px', height: '100px', lineHeight: '100px', fontSize: '2rem' }}
              >
                CO
              </div>
              <h4>Calvince Owino Ochieng</h4>
              <p className="text-muted">Founder & CEO — Jalsoft | Co-Founder, SmartEduOps</p>
              <p>Visionary leader behind SmartEduOps, with expertise in education technology and a passion for transforming African schools through innovative digital solutions.</p>
            </div>
          </div>
          <div className="col-md-5 text-center mb-4">
            <div className="p-4">
              <div 
                className="bg-primary text-white rounded-circle mx-auto mb-3" 
                style={{ width: '100px', height: '100px', lineHeight: '100px', fontSize: '2rem' }}
              >
                LM
              </div>
              <h4>Lewis Onsombi Machabe</h4>
              <p className="text-muted">Co-Founder — SmartEduOps</p>
              <p>Operations and strategy lead, supporting platform deployment, school partnerships, and product alignment with real institutional needs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}