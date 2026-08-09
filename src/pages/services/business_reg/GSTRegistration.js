import React from "react";

import contactImg from "../../../resources/GSTReg1.png"; // your image

export default function GSTRegistration() {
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
          GST Registration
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
          Home → Services → GST Registration
        </h2>
      </div>

      <div className="container my-5">
        <h1
          className="fw"
          style={{ maxWidth: "1440px", textAlign: "left", fontSize: "24px" }}
        >
          GST Registration Online - Process, Documents, Fees, process & Penalty
          in India
        </h1>

        <hr className="border-dark my-4" />

        {/** Introduction */}
        <div className="container my-4">
          <h1 className="gst-heading">Introduction</h1>
          <p className="gst-p ">
            Goods and Services Tax (GST) is a comprehensive indirect tax system
            implemented to streamline taxation in India. Introduced in 2017, GST
            aims to replace multiple state and central taxes, ensuring a uniform
            and transparent tax structure across the country. It eliminates the
            cascading effect of taxation, reducing the overall tax burden on
            consumers and businesses. GST registration is a legal requirement
            for businesses meeting specific criteria, and it offers various
            benefits such as input tax credit, legal recognition, and seamless
            inter-state trade. Moreover, it enhances tax compliance through a
            digital framework, simplifying the process for taxpayers.
          </p>
        </div>

        {/** what is GST Reg */}
        <div className="container my-4">
          <h1 className="gst-heading">What is GST Registration?</h1>
          <p className="gst-p ">
            GST Registration is the statutory process by which a business or a
            person carrying on a trade or profession is assigned a unique
            15-digit Goods and Services Tax Identification Number (GSTIN) by the
            tax authorities. Under the Indian indirect tax regime, this
            registration is mandatory for entities whose aggregate turnover
            exceeds the prescribed threshold limits or who fall under specific
            categories defined by the law
          </p>
        </div>

        {/** Who is required to take GST registration? */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Who is required to take GST registration?
          </h1>
          <p className="gst-p ">
            The CGST Act, 2017 classifies mandatory registration into two
            primary categories: Turnover-based (Section 22) and Compulsory
            Registration (Section 24).
          </p>

          <p className="fw-bold text-start mt-4">
            I.Threshold-Based Registration (Section 22)
          </p>
          <p className="gst-p ">
            Registration is mandatory if the “Aggregate Turnover” in a financial
            year exceeds the specified limits. These limits depend on the nature
            of the supply (Goods vs. Services) and the state of operation.
          </p>

          <table class="table table-striped table-hover table-bordered">
            <thead>
              <tr>
                <th scope="col">Category of Supply</th>
                <th scope="col">
                  Normal Category States (e.g., Maharashtra, Karnataka, Delhi){" "}
                </th>
                <th scope="col">
                  Special Category States (e.g., Manipur, Mizoram, Nagaland)
                </th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <tr>
                <td>Exclusive Supply of Goods</td>
                <td>₹40 Lakhs</td>
                <td>₹20 Lakhs</td>
              </tr>
              <tr>
                <td>Supply of Services</td>
                <td>₹20 Lakhs</td>
                <td>₹10 Lakhs</td>
              </tr>
              <tr>
                <td>Mixed Supplies (Goods & Services)</td>
                <td>₹20 Lakhs</td>
                <td>₹10 Lakhs</td>
              </tr>
            </tbody>
          </table>

          <p className="gst-p  my-4">
            <strong>Note:</strong> “Aggregate Turnover” is calculated on a
            PAN-India basis and includes taxable supplies, exempt supplies,
            exports, and interstate supplies, but excludes inward supplies
            taxable under RCM.
          </p>

          <p className="fw-bold text-start mt-4">
            II.Compulsory Registration Irrespective of Turnover (Section 24)
          </p>
          {/* Description */}
          <p className="gst-p ">
            In certain specific scenarios, the turnover thresholds do not apply,
            and registration is mandatory from the very first transaction:
          </p>

          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>Interstate Taxable Suppliers</li>
            <li>Casual Taxable Persons (CTP)</li>
            <li>Non-Resident Taxable Persons (NRTP)</li>
            <li>E-commerce Participants</li>
            <li>Reverse Charge Liability</li>
            <li>Input Service Distributors (ISD)</li>
            <li>Agents/Brokers</li>
          </ol>
        </div>

        {/** Types of GST Registration: */}
        <div className="container my-4">
          <h1 className="gst-heading">Types of GST Registration:</h1>
          <p className="gst-p ">
            Under the GST regime, registration is not a “one-size-fits-all”
            process. The law provides for various types of registrations based
            on the nature of the business, turnover, and residency status.
          </p>

          <p className="gst-p ">
            As per Sections 22 to 27 of the CGST Act, 2017, the following are
            the primary categories of GST registration:
          </p>

          <table class="table table-striped table-hover">
            <thead>
              <tr>
                <th scope="col">Registration Type</th>
                <th scope="col">Target Entity</th>
                <th scope="col">Key Feature</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <tr>
                <td>Normal Taxpayer</td>
                <td>Businesses exceeding threshold limits.</td>
                <td>Full ITC benefits; monthly/quarterly returns.</td>
              </tr>
              <tr>
                <td>Composition Taxpayer</td>
                <td>Small taxpayers (Turnover &#60; ₹1.5 Cr).</td>
                <td>Lower tax rate; limited compliance; no ITC.</td>
              </tr>
              <tr>
                <td>Casual Taxable Person</td>
                <td>Temporary businesses in a new state.</td>
                <td>Valid for 90 days; advance tax deposit required.</td>
              </tr>

              <tr>
                <td>Non-Resident Taxable Person</td>
                <td>Foreign entities without fixed place in India.</td>
                <td>Temporary; mandatory for occasional supplies.</td>
              </tr>
              <tr>
                <td>Input Service Distributor (ISD)</td>
                <td>Head offices of businesses.</td>
                <td>For distributing ITC to various branches.</td>
              </tr>
              <tr>
                <td>TDS/TCS Registration</td>
                <td>Govt. bodies / E-commerce operators.</td>
                <td>Specifically for deducting/collecting tax at source.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/** Documents Required for GST Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Documents Required for GST Registration
          </h1>
          <div className="container">
            <p className="gst-p  mt-4">
              <strong>For Proprietor / Individual</strong>
            </p>
            {/* Numbered List */}
            <ul className="container-list my-10">
              <li className="list-item">PAN and Aadhaar</li>
              <li className="list-item">Business address proof</li>
              <li className="list-item">Bank statement or cancelled cheque</li>
              <li className="list-item">Passport size photograph</li>
            </ul>
          </div>

          <div className="container">
            <p className="gst-p  mt-4">
              <strong>For LLP / Company</strong>
            </p>
            {/* Numbered List */}
            <ul className="container-list my-10">
              <li className="list-item">PAN of entity</li>
              <li className="list-item">Certificate of incorporation</li>
              <li className="list-item">MOA / AOA / LLP Agreement</li>
              <li className="list-item">Authorised signatory details</li>
              <li className="list-item">Registered office address proof</li>
            </ul>
          </div>
        </div>

        {/** Post-Registration Requirement (Rule 10A) */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Post-Registration Requirement (Rule 10A)
          </h1>

          <p className="gst-p  my-4">
            Under Rule 10A, taxpayers are no longer required to provide bank
            details during the initial application. However, you must update
            your bank account details on the GST portal within 30 days of the
            grant of registration or before filing the first GSTR-1, whichever
            is earlier.
          </p>
        </div>

        {/** Avoiding Common GST Registration Errors: 2026 -Compliance
            Perspective */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Avoiding Common GST Registration Errors: 2026 -Compliance
            Perspective
          </h1>

          <p className="gst-p  my-4">
            Securing a Goods and Services Tax Identification Number (GSTIN) is
            often the first major hurdle for a new business. While the process
            is digital, the high rejection rate of applications—often exceeding
            30% in certain jurisdictions—highlights the strict scrutiny by the
            tax department. For a Chartered Accountant, identifying these “red
            flags” early can save clients from the delays of a Form GST REG-03
            (Notice for Seeking Clarification).
          </p>

          <p className="gst-p  my-4">
            Below are the most frequent errors that lead to application
            rejections or automatic suspensions in 2026.
          </p>

          <p
            className="gst-p my-4 underline"
            style={{ textDecoration: "underline" }}
          >
            <strong>PAN and Legal Name Mismatch</strong>
          </p>

          <p className="gst-p  my-4">
            This is the most fundamental error. The Legal Name of Business
            entered in the application must match the name on the Permanent
            Account Number (PAN) card exactly, including special characters and
            spacing.
          </p>

          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>Proprietorships:</strong> The legal name must be the name
              of the individual, not the trade name. The First Name, Middle
              Name, and Last Name submitted in the application must match the
              data recorded on your PAN exactly. Furthermore, ensure the name on
              your PAN corresponds perfectly with the name on your Aadhaar, as
              even a minor spelling mistake or character discrepancy can trigger
              a “data mismatch” error, leading to the rejection of the
              application during the automated validation or e-KYC process.
            </li>
            <li>
              <strong>Companies/LLPs:</strong> Discrepancies between the PAN and
              the Certificate of Incorporation (COI) will trigger an immediate
              system rejection.
            </li>
          </ol>

          <p
            className="gst-p my-4 underline"
            style={{ textDecoration: "underline" }}
          >
            <strong>Deficiencies in Address Proof</strong>
          </p>
          <p className="gst-p  my-4">
            The “Principal Place of Business” is the most scrutinised field.
            Common errors include:
          </p>
          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              Outdated Utility Bills: Uploading electricity or water bills older
              than two months.
            </li>
            <li>
              Vague Address Details: Failing to mention specific floor numbers,
              room numbers, or premises names.
            </li>
            <li>
              Non-Commercial Zoning: Registering a business in a strictly
              residential zone without proper municipal permissions.
            </li>
            <li>
              Incomplete NOCs: For rented or consent-based premises, the No
              Objection Certificate (NOC) must be signed by the owner whose name
              appears on the utility bill.
            </li>
          </ol>

          <p
            className="gst-p my-4 underline"
            style={{ textDecoration: "underline" }}
          >
            <strong>Rule 10A: The “30-Day” Bank Account Trap</strong>
          </p>
          <p className="gst-p  my-4">
            A major change in recent years is the automatic suspension of GSTINs
            for failing to furnish bank details.
          </p>
          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>The Error:</strong> Taxpayers often wait for their first
              transaction to open a business bank account.
            </li>
            <li>
              <strong>The Rule:</strong> Under Rule 10A, you must update your
              bank details via a non-core amendment within 30 days of
              registration or before filing GSTR-1, whichever is earlier.
              Failure results in automatic system-based suspension.
            </li>
          </ol>

          <p
            className="gst-p my-4 underline"
            style={{ textDecoration: "underline" }}
          >
            <strong>Technical and Procedural Lapses</strong>
          </p>

          <table class="table table-striped table-hover">
            <thead>
              <tr>
                <th scope="col">Error Type</th>
                <th scope="col">Impact</th>
                <th scope="col">Prevention</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <tr>
                <td>Blurred Documents </td>
                <td>REG-03 Notice</td>
                <td>
                  Ensure all scans are high-resolution and below the size limit
                  (typically 100KB-1MB).
                </td>
              </tr>
              <tr>
                <td>Aadhaar Auth Failure</td>
                <td>Physical Verification</td>
                <td>
                  Ensure the primary signatory’s mobile number is linked to
                  Aadhaar for biometric/OTP e-KYC.
                </td>
              </tr>
              <tr>
                <td>Wrong HSN/SAC</td>
                <td>Audit Risk</td>
                <td>
                  Select the top 5 HSN/SAC codes that accurately represent the
                  core business activity.
                </td>
              </tr>

              <tr>
                <td>Ignoring REG-03 </td>
                <td>Application Rejection </td>
                <td>
                  Replies to clarification notices must be filed within 7
                  working days.
                </td>
              </tr>
            </tbody>
          </table>

          <p
            className="gst-p mt-5 underline"
            style={{ textDecoration: "underline" }}
          >
            <strong>Shared and Virtual Office Risks (2026 Update)</strong>
          </p>
          <p className="gst-p ">
            With the rise of virtual offices, GST officers have increased
            Physical Verifications under Rule 25.
          </p>
          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>Errors:</strong> Lack of a physical name board at the
              entrance or no representative present during a surprise visit.
            </li>
            <li>
              <strong>Consequence:</strong> The officer may mark the premises as
              “non-existent,” leading to immediate rejection of the application
              and potential blacklisting of the address for future
              registrations.
            </li>
          </ol>
        </div>

        {/** GSTIN */}
        <div className="container my-4">
          <h1 className="gst-heading">GSTIN</h1>

          <p className="gst-p  mt-4">
            GSTIN is a 15-digit unique identification number allotted to a
            registered taxpayer for a specific State or Union Territory under
            GST. It must be quoted on tax invoices and returns to establish the
            authenticity of the supplier and ensure proper tax compliance.
          </p>
        </div>

        {/** GST Registration Certificate */}
        <div className="container my-4">
          <h1 className="gst-heading">GST Registration Certificate</h1>

          <p className="gst-p  mt-4">
            The GST Registration Certificate is issued upon successful
            registration and contains key particulars such as legal name, trade
            name, GSTIN, business locations, authorised signatories, and
            jurisdiction details. <br></br>It is mandatory to display the
            certificate prominently at the principal place of business
          </p>
        </div>

        {/** Penalty for Failure to Obtain GST Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Penalty for Failure to Obtain GST Registration
          </h1>

          <table class="table table-striped table-hover table-bordered">
            <thead>
              <tr>
                <th scope="col">Particulars</th>
                <th scope="col">Penalty Amount</th>
              </tr>
            </thead>
            <tbody className="table-group-divider">
              <tr>
                <td>Failure to obtain GST registration</td>
                <td>
                  Higher of: <br></br>• ₹10,000 or <br></br>• 100% of the tax
                  due
                </td>
              </tr>
            </tbody>
          </table>

          <p className="gst-p  mt-4">
            Thus, where tax is payable, but registration was not obtained, the
            penalty shall be equal to the tax amount evaded, subject to a
            minimum of ₹10,000.
          </p>
        </div>

        {/** Advantages of GST registration */}
        <div className="container my-4">
          <h1 className="gst-heading">Advantages of GST registration</h1>

          <p className="gst-p  mt-4">
            Registering under the Goods and Services Tax (GST) system offers
            numerous advantages for businesses, making tax compliance easier and
            fostering business growth. Below are the key benefits explained in
            detail:
          </p>
          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>Legal Recognition and Enhanced Credibility</strong>{" "}
              <br></br>GST registration provides businesses with official legal
              recognition. This not only ensures compliance with tax laws but
              also enhances the business’s credibility and trustworthiness among
              customers, suppliers, and financial institutions. A GST-registered
              entity is considered more reliable and professional, which can
              lead to better business relationships and increased opportunities.
            </li>
            <li>
              <strong>Eligibility to Claim Input Tax Credit (ITC)</strong>{" "}
              <br></br>One of the major benefits of GST registration is the
              ability to claim Input Tax Credit (ITC). Under the GST framework,
              businesses can deduct the tax paid on purchases (input tax) from
              the tax payable on sales (output tax). This significantly reduces
              the overall tax burden and helps in cost-saving, ultimately
              leading to competitive pricing and improved profitability.
            </li>
            <li>
              <strong>Facilitates Seamless Inter-State Trade</strong> <br></br>
              Prior to GST, businesses had to navigate various state-specific
              taxes when trading across state borders, leading to higher costs
              and compliance burdens. With GST, a unified tax structure allows
              businesses to engage in inter-state trade smoothly without facing
              multiple tax barriers. This is especially beneficial for
              businesses engaged in e-commerce and nationwide distribution.
            </li>
            <li>
              <strong>Simplified and Transparent Taxation System</strong>{" "}
              <br></br>GST replaces multiple indirect taxes such as VAT, excise
              duty, service tax, and entry tax with a single, unified tax
              system. This simplification reduces tax complexity, minimizes the
              chances of tax evasion, and ensures a more transparent and
              efficient tax administration. Businesses can now focus more on
              growth rather than navigating a complicated tax structure.
            </li>
            <li>
              <strong>
                Increased Business Opportunities and Market Expansion
              </strong>{" "}
              <br></br>GST compliance is often a prerequisite for securing
              government tenders, large corporate contracts, and collaborations
              with reputed firms. Registered businesses have a competitive edge,
              as many organizations prefer dealing with GST-compliant entities.
              This expands market reach and opens doors to larger business
              opportunities.
            </li>
            <li>
              <strong>Simplified Return Filing and Compliance</strong>
              <br></br>GST has introduced an online platform for tax filing,
              which has streamlined the return filing process. Businesses can
              submit their returns digitally, reducing paperwork and
              administrative efforts. The automated tax system enhances
              transparency, minimizes errors, and ensures timely compliance,
              reducing the risk of penalties.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}
