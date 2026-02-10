// components/sections/Home/SystemIntroSection.tsx – Choose The Best (MySchool style)
import Link from "next/link";

export default function SystemIntroSection() {
  return (
    <section id="system-intro" className="system-intro section choose-best-section">
      <div className="container position-relative">
        {/* Subtle dotted pattern – edges */}
        <div className="choose-best-dots choose-best-dots--left" aria-hidden />
        <div className="choose-best-dots choose-best-dots--right" aria-hidden />

        <div className="row align-items-center g-4 g-lg-5">
          {/* Left: image with blob and play button */}
          <div className="col-lg-5 order-2 order-lg-1">
            <div className="choose-best-visual position-relative">
              <div className="choose-best-blob" aria-hidden />
              <div className="choose-best-image-wrap rounded-4 overflow-hidden position-relative shadow">
                <img
                  src="/assets/myschool/uploads/2024/12/myschoo-about.jpg"
                  alt="SmartEduOps - School Management"
                  className="img-fluid w-100"
                  width={328}
                  height={413}
                />
                <a
                  href="#"
                  className="choose-best-play position-absolute bottom-0 end-0 m-3 d-flex align-items-center justify-content-center rounded-circle text-white text-decoration-none"
                  aria-label="Play video"
                >
                  <i className="bi bi-play-fill" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: headline, paragraph, features */}
          <div className="col-lg-7 order-1 order-lg-2">
            <p className="choose-best-badge mb-3">SmartEduOps ~</p>
            <h2 className="choose-best-title mb-4">
              Choose <span className="text-accent">The Best</span> School<br className="d-none d-md-inline" /> Management System
            </h2>
            <div className="choose-best-desc-wrap mb-4">
              <p className="choose-best-desc mb-0">
                SmartEduOps is a versatile all-in-one school management system that helps institutions thrive by easily managing all things in one easy to use and friendly software. The wide range of modules in{" "}
                <Link href="/portal" className="text-accent fw-semibold">SmartEduOps Management System</Link>
                {" "}and integrations therein easens the workload and creates a more accurate and transparent way of managing the school.
              </p>
            </div>
            <div className="choose-best-features-row">
              <div className="row g-4 g-lg-5">
                <div className="col-sm-6">
                  <div className="choose-best-feature d-flex align-items-center gap-4">
                    <div className="choose-best-feature-icon flex-shrink-0 d-flex align-items-center justify-content-center">
                      <i className="flaticon flaticon-reliability" aria-hidden />
                    </div>
                    <h4 className="choose-best-feature-title mb-0">User<br /><strong>Friendly</strong></h4>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="choose-best-feature d-flex align-items-center gap-4">
                    <div className="choose-best-feature-icon flex-shrink-0 d-flex align-items-center justify-content-center">
                      <i className="flaticon flaticon-operation" aria-hidden />
                    </div>
                    <h4 className="choose-best-feature-title mb-0">Fully<br /><strong>Integrated</strong></h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
