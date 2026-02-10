// components/layout/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="colophon" className="site-footer-custom dark-background">
      <div className="footer-custom-inner">
        <div className="container py-5">
          <div className="row g-4">
            {/* Logo, description, social */}
            <div className="col-lg-4 col-md-6">
              <Link href="/" className="d-inline-block mb-3">
                <img
                  src="/assets/myschool/uploads/2021/09/myschool-logo-white.png"
                  alt="SmartEduOps"
                  className="attachment-full footer-logo-img"
                />
              </Link>
              <p className="text-white-50 small mb-4">
                SmartEduOps is the leading School Management and best choice for Schools and Colleges. It is one of the best developed system by <a href="https://techinn.co.ke" className="text-white" target="_blank" rel="noopener noreferrer">Techinn Solutions.</a> Very efficient and user friendly.
              </p>
              <div className="ct-icon1 style1 d-flex gap-3">
                <a href="#" className="text-white-50 hover-white" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-white-50 hover-white" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
                <a href="#" className="text-white-50 hover-white" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
                <a href="#" className="text-white-50 hover-white" aria-label="TikTok"><i className="bi bi-tiktok"></i></a>
              </div>
            </div>

            {/* Official info */}
            <div className="col-lg-4 col-md-6">
              <h3 className="item--title h5 text-white mb-3">Official info:</h3>
              <div className="elementor-divider mb-3" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', width: 60 }} />
              <div className="ct-contact-info">
                <div className="item--contact-info d-flex align-items-start gap-3 mb-3 text-white-50">
                  <i className="bi bi-telephone-fill text-white mt-1"></i>
                  <span>0799 492 899</span>
                </div>
                <div className="item--contact-info d-flex align-items-start gap-3 mb-3 text-white-50">
                  <i className="bi bi-envelope text-white mt-1"></i>
                  <span>contact@smarteduops.com<br />support@smarteduops.com</span>
                </div>
                <div className="item--contact-info d-flex align-items-start gap-3 text-white-50">
                  <i className="bi bi-geo-alt-fill text-white mt-1"></i>
                  <span>Shukrani Mall, Room 4A, Mfangano Street, Nairobi.</span>
                </div>
              </div>
              <p className="text-white-50 small mt-3 mb-0">Support Hours: Mon – Sat: 8 am – 5 pm,<br />Sunday: CLOSED</p>
            </div>

            {/* Newsletter */}
            <div className="col-lg-4 col-md-6">
              <h3 className="item--title h5 text-white mb-3">Newsletter</h3>
              <div className="elementor-divider mb-3" style={{ borderTop: '1px solid rgba(255,255,255,0.2)', width: 60 }} />
              <form className="mc4wp-form-basic">
                <div className="ct-field-group">
                  <input
                    type="email"
                    name="EMAIL"
                    placeholder="Your mail address"
                    className="form-control bg-dark border-secondary text-white mb-2"
                    required
                  />
                  <button type="submit" className="btn btn-brand w-100">
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="elementor-divider my-4" style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }} />
          <div className="text-center text-white-50 small">
            <p className="mb-0">
              Copyright © {new Date().getFullYear()} – SmartEduOps – All rights reserved.
              {' '}
              <a href="https://demo.lads.sc.ke/admin" target="_blank" rel="noopener noreferrer" className="text-white-50 hover-white text-decoration-none">Admin Demo</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
