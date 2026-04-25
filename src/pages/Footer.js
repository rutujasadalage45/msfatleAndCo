import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-light pt-4 pb-2">
      <div className="container">
        <div className="row text-center text-md-start">
          {/* Company Info */}
          <div className="col-md-4 mb-3">
            <h5>M S Fatle & Co.</h5>
            <p className="mb-0">
              Trusted Chartered Accountants providing services in <br></br>ITR
              Filing, GST, Audit <br></br>& Financial Consulting.
            </p>
          </div>

          {/* Services */}
          <div className="col-md-4 mb-3">
            <h5>Core Services</h5>
            <ul className="list-unstyled">
              <li>✔ ITR Filing</li>
              <li>✔ GST Registration & Filing</li>
              <li>✔ Audit & Compliance</li>
              <li>✔ Business Registration</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-4 mb-3">
            <h5>Contact</h5>
            <p className="mb-1">📞 9503433507</p>
            <p className="mb-1">📞 9960593740</p>
            <p className="mb-1">✉️ msfatle.co@gmail.com</p>
            <p className="mb-0">📍 Ichalkaranji, 416115</p>
          </div>
        </div>

        <hr className="border-light" />

        {/* Bottom Section */}
        <div className="text-center">
          <p className="mb-1">© 2026 M S Fatle & Co. All Rights Reserved</p>
          <p className="mb-0">
            Developer: <strong>Rutuja Sadalage</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
