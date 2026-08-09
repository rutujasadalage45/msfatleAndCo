import React from "react";
import contactImg from "../../../resources/udyam_reg.png"; // your image

export default function UdyamRegistration() {
  return (
    <div>
      <div
        style={{
          backgroundImage: `url(${contactImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "26vh",
          padding: "10px 10px",
          objectFit: "cover",
        }}
      >
        <h1
          className="fw mt-5"
          style={{
            maxWidth: "1440px",
            textAlign: "left",
            fontSize: "37px",
            marginTop: "20px",
            marginLeft: "20px",
            color: "white",
          }}
        >
          Udyam Registration
        </h1>
        <h2
          style={{
            maxWidth: "1440px",
            textAlign: "left",
            fontSize: "16px",
            marginTop: "20px",
            marginLeft: "25px",
            color: "white",
          }}
        >
          Home → Services → Udyam Registration
        </h2>
      </div>

      <div className="container my-5">
        <h1
          className="fw"
          style={{ maxWidth: "1440px", textAlign: "left", fontSize: "24px" }}
        >
          Udyog Aadhaar Registration/ Udyam Registration
        </h1>

        <hr className="border-dark my-4" />

        <div className="container my-4">
          <p className="gst-p text-muted">
            Udyam Registration -The Micro, Small, and Medium Enterprises (MSME)
            sector has become a crucial and thriving part of India’s economic
            landscape. MSMEs not only play a crucial role in providing large
            employment opportunities but also help in the industrialization of
            rural and backward areas, thereby reducing regional imbalances and
            ensuring a more equitable distribution of national income and
            wealth. They act as ancillary units to large industries and
            contribute significantly to the socio-economic development of the
            country.
          </p>
          <p className="gst-p text-muted">
            However, MSMEs often lack the technological and financial resources
            that large corporations enjoy. To support the growth and
            competitiveness of the sector, the Government of India offers a
            range of schemes, incentives, and subsidies.
          </p>
          <p className="gst-p text-muted">
            <strong>
              Udyam Registration, which replaced Udyog Aadhaar, is a streamlined
              process introduced by the Ministry of Micro, Small & Medium
              Enterprises on July 1, 2020, for registering MSMEs.
            </strong>
            enable them to access these benefits. Businesses registered under
            this system are referred to as <strong>Udyam</strong>, and they
            receive a <strong>permanent registration number</strong> and a{" "}
            <strong>recognition certificate</strong> upon successful
            registration.
          </p>
          <p className="gst-p text-muted">
            The shift from Udyog Aadhaar to Udyam Registration has made the
            process simpler, faster, and completely online, removing paperwork
            and manual verification steps. Udyam Registration is essential for
            accessing government benefits under schemes such as:
          </p>
          {/* Numbered List */}
          <ul className="container-list text-muted">
            <li className="list-item">PAN and Aadhaar</li>
            <li className="list-item">Business address proof</li>
            <li className="list-item">Bank statement or cancelled cheque</li>
            <li className="list-item">Passport size photograph</li>
          </ul>
        </div>

        {/** Benefits of Udyog Aadhaar */}
        <div className="row g-4">
          <div className="container my-4 col-md-6">
            <h1 className="gst-heading">Benefits of Udyog Aadhaar</h1>
            <p className="gst-p text-muted">
              Registering your business under Udyam comes with several benefits:
            </p>
            {/* Numbered List */}
            <ul className="container-list text-muted">
              <li className="list-item">
                Simplified access to government programs, including subsidies
                and incentives
              </li>
              <li className="list-item">
                Eligibility for collateral-free loans through different credit
                guarantee schemes
              </li>
              <li className="list-item">
                Concession in electricity bills and patent registration fees
              </li>
              <li className="list-item">
                Protection against delayed payments from buyers
              </li>
              <li className="list-item">
                Easier access to government tenders with special quotas for
                MSMEs
              </li>
            </ul>
          </div>

          {/** Who Can Register  for MSME Registration */}
          <div className="container my-3 col-md-6">
            <h1 className="gst-heading">
              Who Can Register for MSME Registration
            </h1>
            <p className="gst-p text-muted">
              Any business that falls under the MSME category
            </p>
            {/* Numbered List */}
            <ul className="container-list text-muted">
              <li className="list-item">Sole proprietorships</li>
              <li className="list-item">Partnerships</li>
              <li className="list-item">Private limited companies</li>
              <li className="list-item">
                Limited liability partnerships (LLPs)
              </li>
              <li className="list-item">Self-help groups</li>
              <li className="list-item">Co-operative societies</li>
            </ul>
          </div>
        </div>

        {/** MSME Classification (Effective April 1, 2025) */}
        <div className="container my-4">
          <h1 className="gst-heading">
            MSME Classification (Effective April 1, 2025)
          </h1>
          <p className="gst-p text-muted">
            In line with the updated notification from the Ministry of MSME, the
            classification thresholds for MSMEs have been substantially raised
            to foster business expansion:
          </p>

          <table class="table table-bordered table-striped table-hover">
            <thead>
              <tr>
                <th scope="col">Type of Enterprise</th>
                <th scope="col">Investment in Plant & Machinery / Equipment</th>
                <th scope="col">Annual Turnover</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <tr>
                <td>Micro</td>
                <td>Up to ₹2.5 crore</td>
                <td>Up to ₹10 crore</td>
              </tr>
              <tr>
                <td>Small</td>
                <td>Up to Rs.25 crore.</td>
                <td>Up to ₹100 crore</td>
              </tr>
              <tr>
                <td>Medium</td>
                <td>Up to ₹125 crore</td>
                <td>Up to ₹500 crore</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/** List of Documents Needed for Udyog Aadhaar Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">
            List of Documents Needed for Udyog Aadhaar Registration
          </h1>
          <div className="container">
            <p className="gst-p text-muted mt-2">
              To complete the registration, you’ll need:
            </p>
            {/* Numbered List */}
            <ul className="container-list my-10">
              <li className="list-item">
                Aadhaar number of the business owner
              </li>
              <li className="list-item">PAN of the enterprise</li>
              <li className="list-item">GST number (if applicable)</li>
              <li className="list-item">
                Business details like name, type, address, and bank account
              </li>
              <li className="list-item">
                NIC code (National Industry Classification)
              </li>
              <li className="list-item">
                Number of employees and investment details
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
