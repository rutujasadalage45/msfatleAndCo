import React from "react";

import contactImg from "../../../resources/PF_reg.png"; // your image

export default function PFRegistration() {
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
          PF Registration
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
          Home → Services → PF Registration
        </h2>
      </div>

      <div className="container my-5">
        <h1
          className="fw"
          style={{ maxWidth: "1440px", textAlign: "left", fontSize: "24px" }}
        >
          PF Registration: A Complete Guide for Employers and Employees
        </h1>

        <hr className="border-dark my-4" />

        {/** What is EPF Registration? */}
        <div className="container my-4">
          <h1 className="gst-heading">What is EPF Registration?</h1>
          <p className="gst-p">
            EPF (Employee Provident Fund) registration is a mandatory compliance
            for organizations with 20 or more employees, governed by the
            Employees’ Provident Fund Organization (EPFO) under the Employees’
            Provident Funds & Miscellaneous Provisions Act, 1952. This social
            security initiative is designed to provide financial stability and
            support to employees post-retirement or during emergencies.
          </p>
          <p className="gst-p">
            By registering for EPF, employers and employees contribute a portion
            of the salary into a fund that can be accessed during retirement,
            illness, or other critical situations, ensuring long-term financial
            well-being.
          </p>
        </div>

        {/** Who Qualifies as an Employee Under EPF? */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Who Qualifies as an Employee Under EPF?
          </h1>
          <p className="gst-p">
            As per Section 2(f) of the EPF Act, an “employee” is anyone employed
            for wages in any kind of work, either directly or indirectly, under
            an employer.
          </p>
        </div>

        {/** Types of Employees Covered: */}
        <div className="container my-4">
          <h1 className="gst-heading">Types of Employees Covered:</h1>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              <strong>Full-Time Employees:</strong> Permanently employed staff
              with consistent working hours and benefits.
            </li>
            <li className="list-item">
              <strong>Part-Time Employees:</strong> Individuals working limited
              hours or on specific tasks.
            </li>
            <li className="list-item">
              <strong>Remote/Work-from-Home Employees:</strong> Employees
              working remotely can also be registered.
            </li>
            <li className="list-item">
              <strong>Contractual Workers:</strong> Hired for specific projects;
              employers must ensure EPF compliance.
            </li>
            <li className="list-item">
              <strong>Consultants:</strong> Hired for their expertise for a
              limited period; may fall under EPF depending on terms of
              employment.
            </li>
            <li className="list-item">
              <strong>Freelancers:</strong> As per the Social Security Code
              (2020), freelancers can now be included under EPF benefits.
            </li>
          </ul>
        </div>

        {/** EPF Registration Applicability */}
        <div className="container my-4">
          <h1 className="gst-heading">EPF Registration Applicability</h1>
          <p className="gst-p  mb-1">
            EPF registration is <strong>mandatory</strong> for:
          </p>
          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              Any establishment employing <strong>20 or more employees.</strong>
            </li>
            <li className="list-item">
              Any <strong>factory</strong> engaged in industry with 20+ workers.
            </li>
            <li className="list-item">
              Establishments notified by the <strong>Central Government</strong>
              , regardless of the number of employees.
            </li>
          </ul>
        </div>

        {/** Types of Registration: */}
        <div className="container my-4">
          <h1 className="gst-heading">Types of Registration:</h1>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              <strong>Mandatory Registration:</strong> For establishments with
              20 or more employees.
            </li>
            <li className="list-item">
              <strong>Voluntary Registration:</strong> For establishments with
              fewer than 20 employees but willing to offer EPF benefits.
            </li>
            <li className="list-item">
              <strong>All Recognized Establishments:</strong> Entities falling
              under the Act’s purview must register with EPFO.
            </li>
          </ul>
        </div>

        {/** Key Benefits of EPF Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">Key Benefits of EPF Registration</h1>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              <strong>Employer’s Contribution</strong> <br></br>One of the major
              advantages of EPF registration is that the employer shares the
              responsibility of contribution along with the employee. This
              includes not only the EPF amount but also contributions toward the
              Employee Pension Scheme (EPS), enhancing the overall retirement
              fund.
            </li>
            <li className="list-item">
              <strong>Financial Safety Net</strong> <br></br>The EPF acts as a
              reliable source of financial security during critical times such
              as retirement, medical emergencies, permanent disability, or in
              case of the employee’s demise. It ensures that the employee and
              their family have a backup during unforeseen situations.
            </li>
            <li className="list-item">
              <strong>Portability of PF Account</strong> <br></br>Employees do
              not need to close their EPF account when switching jobs. The
              account can easily be transferred to the new employer, allowing
              continuity and accumulation of funds without interruption.
            </li>
            <li className="list-item">
              <strong>Support for Long-Term Goals</strong> <br></br>Funds
              accumulated in the EPF account can be utilized for long-term
              objectives like purchasing a home, children’s education, or
              marriage—making it a practical savings tool.
            </li>
            <li className="list-item">
              <strong>Minimized Financial Risk</strong> <br></br>EPF
              contributions help reduce financial uncertainties for employees
              and their dependents. In times of emergencies or unexpected
              events, this fund provides essential monetary relief.
            </li>
            <li className="list-item">
              <strong>Universal Account Number (UAN)</strong> <br></br>Upon
              successful registration, employees are issued a Universal Account
              Number (UAN) that remains unchanged throughout their career.
              Whether they change jobs or move to a different city, the same UAN
              remains valid across all employers in India.
            </li>
            <li className="list-item">
              <strong>Insurance Coverage (EDLI)</strong> <br></br>Employees
              enrolled in EPF are also eligible for the Employee Deposit Linked
              Insurance (EDLI) scheme. This offers life insurance coverage at a
              nominal rate of 0.5% of the employee’s salary. Employees can avail
              of this benefit by opting into the scheme.
            </li>
            <li className="list-item">
              <strong>Retirement Savings Mechanism</strong> <br></br>The EPF
              serves as a systematic savings plan for retirement. Contributions
              made over the years accumulate into a significant corpus, which
              employees can access post-retirement for a financially secure
              life.
            </li>
            <li className="list-item">
              <strong>Pension Benefits</strong> <br></br>A portion of the EPF
              contribution (more than 8.33%) is allocated directly to the
              Employee Pension Scheme (EPS). This helps in building a pension
              fund, enabling employees to receive monthly pension payouts after
              retirement.
            </li>
          </ul>
        </div>

        {/** EPF Contribution Structure */}
        <div className="container my-4">
          <h1 className="gst-heading">EPF Contribution Structure</h1>

          {/* Numbered List */}
          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>Eligibility for EPF Membership</strong>
            </li>
            <p className="gst-p">
              Every salaried individual who resides in India is eligible to
              become a member of the Employees’ Provident Fund (EPF) scheme.
              Membership begins from the very first day of employment, ensuring
              immediate access to EPF benefits.Once enrolled, the employee
              becomes entitled to a wide range of benefits under the EPF scheme,
              including pension, insurance, and retirement savings.For employees
              earning ₹15,000 or more per month, enrollment under EPF is
              compulsory. However, those earning below this threshold can also
              opt to join the scheme voluntarily.As per EPFO guidelines, the
              employee is required to contribute a minimum of 12% of their basic
              salary plus dearness allowance (DA). They also have the option to
              make additional voluntary contributions for enhanced savings under
              the Voluntary Provident Fund (VPF) scheme.As per EPFO guidelines,
              the employee is required to contribute a minimum of 12% of their
              basic salary plus dearness allowance (DA). They also have the
              option to make additional voluntary contributions for enhanced
              savings under the Voluntary Provident Fund (VPF) scheme.
            </p>
            <li>
              <strong>Contribution Breakdown:</strong>
            </li>
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th scope="col">Category</th>
                  <th scope="col">Contribution Rate</th>
                </tr>
              </thead>
              <tbody className="table-group-divider">
                <tr>
                  <td>Employee</td>
                  <td>12% of Basic Pay + DA</td>
                </tr>
                <tr>
                  <td>Employer</td>
                  <td>12% of Basic Pay + DA (incl. EPS)</td>
                </tr>
                <tr>
                  <td>Voluntary PF (VPF)</td>
                  <td>Up to 100% of salary (employee only)</td>
                </tr>
              </tbody>
            </table>
            <p className="gst-p fw-bold">
              Timely Compliance & Due Dates for EPF Contributions
            </p>
            <p className="gst-p">
              The Provident Fund (PF) contribution comprises two components:
            </p>
            {/* Numbered List */}
            <ul className="container-list my-10">
              <li className="list-item">
                The employee’s share, which is deducted directly from their
                monthly salary, and
              </li>
              <li className="list-item">
                The employer’s share, which is matched and contributed by the
                organization.
              </li>
            </ul>
            <br></br>
            <p className="gst-p">
              Both contributions together form the total PF amount, which must
              be deposited on or before the 15th of the following month. For
              instance, the contribution for the month of April should be
              deposited on or before May 15th.
            </p>
            <p className="gst-p">
              Failing to meet these deadlines may result in interest penalties
              and damages imposed by the Employees’ Provident Fund Organization
              (EPFO).
            </p>

            <p className="gst-p fw-bold">EPF Compliance Calendar</p>
            <table class="table table-striped table-hover">
              <thead>
                <tr>
                  <th scope="col">Compliance Activity</th>
                  <th scope="col">Due Date</th>
                </tr>
              </thead>
              <tbody className="table-group-divider">
                <tr>
                  <td>Monthly PF Contribution</td>
                  <td>On or before the 15th of each month</td>
                </tr>
                <tr>
                  <td>ECR (Electronic Challan cum Return) Filing</td>
                  <td>On or before the 15th of each month</td>
                </tr>
                <tr>
                  <td>Annual PF Return Filing</td>
                  <td>25th April every year</td>
                </tr>
              </tbody>
            </table>
          </ol>
        </div>

        {/** Get Expert Assistance for EPF Registration & Compliance */}
        <div className="container my-6">
          <h1 className="gst-heading">
            Get Expert Assistance for EPF Registration & Compliance
          </h1>
          <p className="gst-p  mb-1">📌 Our Services Include:</p>
          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">PF Registration for Employers</li>
            <li className="list-item">Monthly & Annual PF Return Filing</li>
            <li className="list-item">EPF Compliance Management</li>
            <li className="list-item">Expert PF Consultation in Pune</li>
            <li className="list-item">Voluntary PF & VPF Advisory</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
