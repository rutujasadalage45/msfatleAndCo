import React from "react";
import banner from "../resources/home2.png"; // your image

export default function Home() {
  return (
    <div className="position-relative">
      {/* Background Image */}
      <img
        src={banner}
        alt="banner"
        className="img-fluid w-100 d-block"
        style={{ height: "550px", objectFit: "cover" }}
      />

      {/* Overlay Content */}
      <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center">
        <div className="container-fluid">
          <div className="row">
            {/* LEFT SIDE */}
            <div className="col-md-6" style={{ padding: "10px" }}>
              <div
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.36)",
                  padding: "20px",
                  borderRadius: "10px",
                }}
              >
                <h3 className="fw-bold mb-3">What we do....</h3>

                <p className="text-dark">
                  At M S Fatle & Co., we provide reliable and professional
                  accounting and taxation services. We help individuals and
                  businesses manage their financial responsibilities with
                  accuracy and confidence.
                </p>

                <p className="text-dark">
                  Our services include ITR Filing, GST compliance, Audit, and
                  Business Registration. We ensure timely delivery,
                  transparency, and complete client satisfaction.
                </p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="col-md-6 text-end pe-5 d-flex flex-column justify-content-center">
              <h1 className="fw-bold text-dark display-4">M S Fatle & Co.</h1>

              <p className="fw-bold text-dark fs-4">
                Trusted Chartered Accountants
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
