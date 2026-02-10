// components/sections/Home/CTASection.tsx
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="ct-cta1 section py-0">
      <div
        className="container-fluid py-5"
        style={{
          background: "linear-gradient(90deg, var(--gradient-color-from) 0%, var(--gradient-color-to) 100%)",
        }}
      >
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-lg-8 text-center text-lg-start text-white mb-4 mb-lg-0">
              <h3 className="mb-0 fw-bold">Don&apos;t be left out – Choose SmartEduOps</h3>
            </div>
            <div className="col-lg-4 text-center text-lg-end">
              <Link href="/contact" className="btn btn-light btn-lg px-4 py-3 fw-bold">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
