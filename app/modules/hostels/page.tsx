"use client";

import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ModuleSidebar from "@/components/sections/Modules/ModuleSidebar";

export default function HostelsModulePage() {
  return (
    <>
      <Header />

      <div className="page-title light-background module-page-title">
        <div className="container d-lg-flex justify-content-between align-items-center">
          <h1 className="mb-2 mb-lg-0">Hostels Module</h1>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/#modules">Modules</Link>
              </li>
              <li className="current">Hostels</li>
            </ol>
          </nav>
        </div>
      </div>

      <div id="content" className="site-content module-content">
        <div className="content-inner">
          <div className="container content-container">
            <div className="row content-row">
              <main id="main" className="site-main w-100">
                <article className="module-entry">
                  <div className="entry-body">
                    <div className="entry-content clearfix">
                      <section className="module-layout section">
                        <div className="container">
                          <div className="row g-4 g-lg-5">
                            {/* Left: Sticky sidebar */}
                            <div className="col-lg-4 col-xl-3">
                              <div className="module-sidebar-sticky">
                                <ModuleSidebar />
                              </div>
                            </div>

                            {/* Right: Main content – copy as in MySchool HTML */}
                            <div className="col-lg-8 col-xl-9">
                              <div className="ct-image-single ct-no-effect mb-4" data-width="" data-height="">
                                <div className="ct-image-single--inner">
                                  {/* Empty as in original HTML */}
                                </div>
                              </div>

                              <div className="ct-heading h-align- item-st-default highlight-style1 mb-3">
                                <div className="ct-heading--inner">
                                  <h3 className="item--title st-default" data-wow-delay="ms">
                                    <span className="ct-text-inner">UI/UX &#038; Web Design</span>
                                  </h3>
                                </div>
                              </div>

                              <div className="ct-text-editor elementor-clearfix mb-5">
                                <div className="ct-item--inner">
                                  <div className="ct-text-editor elementor-clearfix">
                                    With over a decade of experience, we&apos;ve established ourselves as one of the pioneering agencies in the region. Our small, flexible, agile and design-led structures and processes allow us to be highly responsive and innovative. We&apos;re made of passionate leaders, strategists, managers, developers, animators and designers who work together under one umbrella. We are a digitally-led, full-service creative agency. We combine strategy, marketing, design.
                                  </div>
                                </div>
                              </div>

                              <section className="elementor-section elementor-inner-section elementor-element elementor-element-3b1de267 elementor-section-boxed elementor-section-height-default elementor-section-height-default ct-header-fixed-none ct-column-none ct-row-scroll-none ct-row-gradient--none mb-5" data-id="3b1de267" data-element_type="section">
                                <div className="elementor-container elementor-column-gap-extended">
                                  <div className="row g-4">
                                    <div className="col-md-6">
                                      <div className="ct-fancy-box ct-fancy-box-layout1 style1" data-wow-delay="ms">
                                        <div className="item--inner">
                                          <div className="item--icon">
                                            <i className="bi bi-award" aria-hidden="true" />
                                          </div>
                                          <div className="item--meta">
                                            <h4 className="item--title">
                                              Why <cite>It soft?</cite>
                                            </h4>
                                            <div className="item--description">We&apos;re making room for self care today with plan.</div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="col-md-6">
                                      <div className="ct-fancy-box ct-fancy-box-layout1 style1" data-wow-delay="ms">
                                        <div className="item--inner">
                                          <div className="item--icon">
                                            <i className="bi bi-headset" aria-hidden="true" />
                                          </div>
                                          <div className="item--meta">
                                            <h4 className="item--title">
                                              Unlimited support
                                            </h4>
                                            <div className="item--description">New range coming in on a weekly basis veg section.</div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </section>

                              <section className="elementor-section elementor-inner-section elementor-element elementor-element-760c6df3 elementor-section-boxed elementor-section-height-default elementor-section-height-default ct-header-fixed-none ct-column-none ct-row-scroll-none ct-row-gradient--none mb-5" data-id="760c6df3" data-element_type="section">
                                <div className="elementor-container elementor-column-gap-extended">
                                  <div className="row align-items-center g-4">
                                    <div className="col-md-5">
                                      <div className="ct-image-single ct-" data-width="" data-height="" data-wow-delay="ms">
                                        <div className="ct-image-bg bg-image" style={{ backgroundImage: "url(https://myschool.co.ke/wp-content/uploads/2021/09/theme4.jpg)", minHeight: 280 }} />
                                      </div>
                                    </div>
                                    <div className="col-md-7">
                                      <div className="ct-heading h-align- item-st-default highlight-style1 mb-3">
                                        <div className="ct-heading--inner">
                                          <h3 className="item--title st-default" data-wow-delay="ms">
                                            <span className="ct-text-inner">We serve the best work</span>
                                          </h3>
                                        </div>
                                      </div>
                                      <div className="ct-text-editor elementor-clearfix">
                                        <div className="ct-item--inner">
                                          <div className="ct-text-editor elementor-clearfix">
                                            By initiating your project with Fingent, you get a dedicated and skilled team backing you up round-the-clock. All our processes are  the customer oriented, designed to reduce the cost of business operations.
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </section>

                              <section className="elementor-section elementor-inner-section elementor-element elementor-element-7a02a660 elementor-section-boxed elementor-section-height-default elementor-section-height-default ct-header-fixed-none ct-column-none ct-row-scroll-none ct-row-gradient--none" data-id="7a02a660" data-element_type="section">
                                <div className="elementor-container elementor-column-gap-extended">
                                  <div className="row g-4">
                                    <div className="col-md-4">
                                      <div className="ct-fancy-box ct-fancy-box-layout3 style1" data-wow-delay="ms">
                                        <div className="item--inner">
                                          <div className="item--meta">
                                            <div className="item--icon icon-psb">
                                              <i className="bi bi-award" aria-hidden="true" />
                                            </div>
                                            <h4 className="item--title">
                                              Best quality <br />support
                                            </h4>
                                          </div>
                                          <div className="item--description el-empty"></div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="col-md-4">
                                      <div className="ct-fancy-box ct-fancy-box-layout3 style1" data-wow-delay="ms">
                                        <div className="item--inner">
                                          <div className="item--meta">
                                            <div className="item--icon icon-psb">
                                              <i className="bi bi-shield-check" aria-hidden="true" />
                                            </div>
                                            <h4 className="item--title">
                                              Money back  <br />guarantee
                                            </h4>
                                          </div>
                                          <div className="item--description el-empty"></div>
                                        </div>
                                      </div>
                                    </div>
                                    <div className="col-md-4">
                                      <div className="ct-fancy-box ct-fancy-box-layout3 style1" data-wow-delay="ms">
                                        <div className="item--inner">
                                          <div className="item--meta">
                                            <div className="item--icon icon-psb">
                                              <i className="bi bi-currency-dollar" aria-hidden="true" />
                                            </div>
                                            <h4 className="item--title">
                                              Cheap price <br />provider
                                            </h4>
                                          </div>
                                          <div className="item--description el-empty"></div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </section>
                            </div>
                          </div>
                        </div>
                      </section>
                    </div>
                  </div>
                </article>
              </main>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
