// components/sections/Home/PricingSection.tsx – structure from myschool HTML: item--sub-title, ct-pricing-single, pricing--meta, item--image, pricing--icon icon-psb
import Link from 'next/link'

const FEATURES = [
  'All Modules',
  'Payment Integration',
  'Bulk SMS Integration',
  'Bulk Email Integration',
  'Students / Parents Portals',
  'Mobile Application',
  '24/7 Full Support',
]

export default function PricingSection() {
  const plans = [
    { name: 'Monthly Plan', price: 'Ksh 2,000', iconClass: 'flaticon flaticon-shield-2', bgImg: '/assets/myschool/uploads/2022/12/h7-pricing1.png' },
    { name: 'Quarterly Plan', price: 'Ksh 7,000', iconClass: 'flaticon flaticon-shield-1', bgImg: '/assets/myschool/uploads/2022/12/h7-pricing3.png' },
    { name: 'Yearly Plan', price: 'Ksh 18,000', iconClass: 'flaticon flaticon-shield-3', bgImg: '/assets/myschool/uploads/2022/12/h7-pricing2.png' },
  ]

  return (
    <section id="pricing" className="pricing section py-5">
      <div className="container" data-aos="fade-up">
        <div className="text-center mb-5">
          <div className="item--sub-title style-box-gr mb-2">
            <span>~ Pricing Plan ~</span>
          </div>
          <h3 className="item--title st-default">
            <span className="ct-text-inner">
              Our <cite className="ct-text-highlight">Awesome</cite> Pricing Plans
            </span>
          </h3>
        </div>
        <div className="row g-4 justify-content-center">
          {plans.map((plan, i) => (
            <div className="col-lg-4 col-md-6" key={i}>
              <div
                className="ct-pricing-single ct-pricing-single1"
                data-aos="fade-up"
                data-aos-delay={100 + i * 100}
              >
                <div className="pricing--meta">
                  <div
                    className="item--image bg-image"
                    style={{ backgroundImage: plan.bgImg ? `url(${plan.bgImg})` : undefined }}
                    aria-hidden
                  />
                  <h5 className="pricing--title">{plan.name}</h5>
                  <div className="pricing--icon icon-psb">
                    <i className={plan.iconClass} aria-hidden />
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 100 100" version="1.1" preserveAspectRatio="none" className="pricing--meta-svg" aria-hidden>
                    <path fill="#fff" stroke="none" d="M0 100 L100 0 L200 100 Z" />
                  </svg>
                </div>
                <div className="pricing--holder">
                  <div className="pricing--price">{plan.price}</div>
                  <ul className="pricing--feature list-unstyled">
                    {FEATURES.map((f, j) => (
                      <li key={j}>
                        <i className="fa fa-check" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="pricing--button">
                    <Link href="/contact" className="btn btn-primary">
                      Get A Quote
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
