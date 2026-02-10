// components/sections/Home/ServicesSection.tsx
export default function ServicesSection() {
  const services = [
    { icon: "bi-palette", title: "UI/UX Design\nServices" },
    { icon: "bi-briefcase", title: "Business\nConsultation" },
    { icon: "bi-globe", title: "Website\nDevelopment" },
    { icon: "bi-headset", title: "Support\nManagement" },
    { icon: "bi-graph-up-arrow", title: "Market\nResearch" },
  ];

  return (
    <section id="services" className="services section bg-light py-5">
      <div className="container" data-aos="fade-up">
        <div className="row g-4 justify-content-center">
          {services.map((service, i) => (
            <div className="col-6 col-md-4 col-lg" key={i}>
              <div
                className="ct-fancy-box ct-fancy-box-layout5 text-center p-4 bg-white rounded shadow-sm h-100 position-relative overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={i * 40}
              >
                <div
                  className="item--icon rounded-circle d-inline-flex align-items-center justify-content-center mb-3 mx-auto"
                  style={{ width: 64, height: 64, background: 'rgba(13, 104, 174, 0.1)', color: 'var(--primary-color)' }}
                >
                  <i className={`bi ${service.icon} fs-3`}></i>
                </div>
                <h4 className="item--title mb-0" style={{ whiteSpace: 'pre-line', fontSize: '1rem' }}>
                  {service.title}
                </h4>
                <div className="item--overlay position-absolute bottom-0 start-0 end-0" style={{ height: 4, background: 'linear-gradient(to left, var(--gradient-color-from), var(--gradient-color-to))' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
