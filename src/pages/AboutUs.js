import React from "react";
import bg from "../resources/about4.png"; // your image

export default function AboutUs() {
  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        padding: "10px 10px",
        objectFit: "cover",
      }}
    >
      {/* Overlay */}
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.31)",
          minHeight: "100vh",
          padding: "40px 60px",
        }}
      >
        {/* HEADER */}
        <h1
          className="fw-bold"
          style={{ maxWidth: "1440px", textAlign: "left" }}
        >
          About MS Fatle & Co.
        </h1>
        <p
          className="text-muted mb-4"
          style={{ maxWidth: "1440px", textAlign: "left" }}
        >
          Your trusted partner for accounting, taxation, and financial
          consulting services.
        </p>
        {/* INTRO */}
        <div className="mb-5" style={{ maxWidth: "1400px", textAlign: "left" }}>
          <p>
            MS Fatle & Co. is a professionally managed Chartered Accountant firm
            offering a wide range of services including taxation, GST
            compliance, audit, and financial advisory. We are committed to
            delivering accurate, timely, and reliable services to individuals
            and businesses.
          </p>

          <p>
            Our approach is client-focused, ensuring personalized solutions that
            align with your financial goals. We simplify complex financial
            processes so you can focus on growing your business with confidence.
          </p>
        </div>
        <hr className="border-dark" /> <br></br>
        {/* SERVICES SECTION */}
        <div className="mb-5">
          <h3
            className="fw-bold mb-3"
            style={{ maxWidth: "1440px", textAlign: "left" }}
          >
            Our Core Services
          </h3>

          <div
            className="row shadow"
            style={{ maxWidth: "800px", padding: "15px 15px" }}
          >
            <div
              className="col-md-3 mb-3"
              style={{ marginTop: "15px", padding: "10px 10px" }}
            >
              <div className="p-3 shadow-sm bg-white rounded">
                🧾 <strong>ITR Filing</strong>
                <p className="mb-0 text-muted">
                  Accurate and hassle-free income tax filing.
                </p>
              </div>
            </div>

            <div
              className="col-md-3 mb-3"
              style={{ marginTop: "15px", padding: "10px 10px" }}
            >
              <div className="p-3 shadow-sm bg-white rounded">
                🧮 <strong>GST Services</strong>
                <p className="mb-0 text-muted">
                  Registration, filing, and compliance support.
                </p>
              </div>
            </div>

            <div
              className="col-md-3 mb-3"
              style={{
                marginTop: "15px",
                padding: "10px 10px",
              }}
            >
              <div className="p-3 shadow-sm bg-white rounded">
                📊 <strong>Audit</strong>
                <p className="mb-0 text-muted">
                  Reliable audit and assurance services.
                </p>
              </div>
            </div>

            <div
              className="col-md-3 mb-3"
              style={{ marginTop: "15px", padding: "10px 10px" }}
            >
              <div className="p-3 shadow-sm bg-white rounded">
                🏢 <strong>Business Setup</strong>
                <p className="mb-0 text-muted">
                  Complete registration and compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
        {/* WHY CHOOSE US */}
        <div className="mb-5">
          <h3
            className="fw-bold mb-3"
            style={{ maxWidth: "800px", textAlign: "left" }}
          >
            Our Approach ✅
          </h3>

          <div>
            <div style={{ maxWidth: "800px", textAlign: "left" }}>
              ✔ Experienced professionals<br></br>✔ Timely and accurate services
              <br></br>
              ✔Transparent communication<br></br> ✔ Personalized solutions
              <br></br> ✔ Strong compliance expertise<br></br> ✔ Client-first
              approach<br></br> ✔ Affordable pricing<br></br>✔ Long-term support
              <br></br>
            </div>
          </div>
        </div>
        <hr className="border-dark" /> <br></br>
        {/* VISION + MISSION */}
        <h3
          className="fw-bold mb-3"
          style={{
            maxWidth: "800px",
            textAlign: "left",
            marginBottom: "20px",
          }}
        >
          Vision & Mission
        </h3>
        <div className="mb-5">
          <div style={{ marginBottom: "10px" }}>
            <div
              className="p-3 shadow-sm rounded shadow"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.53)" }}
            >
              <h5 style={{ textAlign: "left" }}>Vision</h5>
              <p className="mb-0 text-muted" style={{ textAlign: "left" }}>
                To be a trusted and respected Chartered Accountant firm where
                clients feel confident that their financial affairs are managed
                with care, clarity, and integrity. We strive to provide
                consistent, reliable, and high-quality professional services
                that address client needs effectively and responsibly. Our aim
                is to build long-term relationships based on trust and
                understanding, while fostering a collaborative and ethical work
                environment. We are committed to upholding the highest standards
                of professionalism, continuous learning, and responsible
                practice, ensuring that our services remain relevant and
                dependable in a dynamic financial and regulatory landscape.
              </p>
            </div>
          </div>

          <div>
            <div
              className="p-3 shadow-sm rounded shadow"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.53)" }}
            >
              <h5 style={{ textAlign: "left" }}>Mission</h5>
              <p className="mb-0 text-muted" style={{ textAlign: "left" }}>
                Our mission is to provide reliable, accurate, and timely
                professional services in the areas of accounting, taxation,
                audit, and financial advisory. We aim to understand the unique
                needs of each client and offer practical and well-informed
                solutions that support their financial responsibilities and
                objectives. We are committed to maintaining high standards of
                integrity, confidentiality, and professionalism in all our
                engagements. Through continuous learning and adherence to
                evolving laws and regulations, we strive to deliver services
                that are consistent, responsible, and aligned with ethical
                practices.
              </p>
            </div>
          </div>
        </div>
        {/* FOUNDER */}
        <div className="mb-4" style={{ maxWidth: "900px" }}>
          <h3
            className="fw-bold mb-2"
            style={{ textAlign: "left", marginTop: "50px" }}
          >
            Founder
          </h3>
          <p className="fw-bold mb-0" style={{ textAlign: "left" }}>
            CA Mahendra Fatle
          </p>
          <p className="fw-bold mb-0" style={{ textAlign: "left" }}>
            Shrikant Fatle
          </p>
          <p className="text-muted" style={{ textAlign: "left" }}>
            Founder & Managing Partner
          </p>

          <p style={{ textAlign: "left", marginBottom: "10px" }}>
            With extensive experience in taxation, audit, and financial
            consulting, our founder is dedicated to delivering high-quality
            services and building long-term client relationships based on trust
            and professionalism.
          </p>
        </div>
      </div>
    </div>
  );
}
