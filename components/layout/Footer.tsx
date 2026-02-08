// components/layout/Footer.tsx
import Link from 'next/link';

export default function Footer() {
  return (
    <footer id="footer" className="footer position-relative light-background">
      <div className="container footer-top">
        <div className="row gy-4">
          {/* About SmartEduOps */}
          <div className="col-lg-4 col-md-6 footer-about">
            <Link href="/" className="logo d-flex align-items-center">
              <img src="/assets/img/smarteduops-logo.png" alt="SmartEduOps - School Management Systems" className="logo-img" />
            </Link>
            <p className="mt-3">
              The Operating System for African Schools — powering modern, accountable, and data-driven education across the continent.
            </p>
            <div className="footer-contact pt-3">
              <p><strong>Phone:</strong> <span>+254 799 311 413</span></p>
              <p><strong>Email:</strong> <span>info@smarteduops.com</span></p>
              <p><strong>Live Platform:</strong> <a href="https://smarteduops.com" target="_blank" rel="noopener noreferrer">smarteduops.com</a></p>
            </div>
            <div className="social-links d-flex mt-4">
              {/* Add your actual social links when ready */}
              <a href="#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a>
              <a href="#" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
              <a href="#" aria-label="GitHub"><i className="bi bi-github"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Product</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/#modules">Core Modules</Link></li>
              <li><Link href="/#demo">Live Demo</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Solutions</h4>
            <ul>
              <li><Link href="/#attendance">Attendance Intelligence</Link></li>
              <li><Link href="/#finance">IPSAS-Aligned Finance</Link></li>
              <li><Link href="/#transport">Transport & Accommodation</Link></li>
              <li><Link href="/#simulation">CBE Simulations</Link></li>
              <li><Link href="/#analytics">Predictive Analytics</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Company</h4>
            <ul>
              <li><Link href="/about#team">Our Team</Link></li>
              <li><Link href="/contact">Support</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service">Terms of Service</Link></li>
              <li><a href="https://jalsoft.com" target="_blank" rel="noopener noreferrer">Jalsoft Technologies</a></li>
            </ul>
          </div>

          {/* Legal / Compliance */}
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Trust & Compliance</h4>
            <ul>
              <li><span>Zero-Trust Security</span></li>
              <li><span>GDPR & Kenya DPA Compliant</span></li>
              <li><span>Role-Based Access (RBAC)</span></li>
              <li><span>Audit-Ready Logs</span></li>
              <li><span>Multi-Branch Ready</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container copyright text-center mt-4">
        <p>
          © {new Date().getFullYear()} <strong>Jalsoft Technologies</strong>. All Rights Reserved.
        </p>
        <div className="credits">
          Built in Kenya for African Schools
          <br />
          <small>SmartEduOps is not just software. It is the accountability infrastructure for Africa’s education system.</small>
        </div>
      </div>
    </footer>
  );
}