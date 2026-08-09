import React from "react";

import contactImg from "../../../resources/ESIC_Reg.png"; // your image

export default function ESIC_Registration() {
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
          ESIC Registration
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
          Home → Services → ESIC Registration
        </h2>
      </div>

      <div className="container my-5">
        <h1
          className="fw"
          style={{ maxWidth: "1440px", textAlign: "left", fontSize: "24px" }}
        >
          ESIC Registration
        </h1>

        <hr className="border-dark my-4" />

        {/** ESIC Registration */}
        <div className="container my-4">
          <p className="gst-p">
            When you’re running a business in India that employs workers, ESIC
            Registration isn’t just a good idea—it’s a legal necessity under
            certain conditions. The Employees’ State Insurance Corporation
            (ESIC) is a government-run initiative that offers financial,
            medical, and social protection to employees and their families. It
            plays a crucial role in supporting the working class by offering
            timely aid during health-related emergencies. Employee State
            Insurance (ESIC) is a comprehensive social security scheme
            introduced by the Government of India to provide protection to
            employees in the private sector. It is managed by an autonomous body
            called the Employees’ State Insurance Corporation, functioning under
            the Ministry of Labour and Employment.
          </p>
          <p className="gst-p">
            This scheme was specifically designed to support employees and their
            families in case of illness, injury, disability, or maternity by
            offering immediate medical treatment and financial assistance. It
            ensures the employee’s well-being and also reduces the financial
            burden of unexpected medical costs.
          </p>
        </div>

        {/** Why is ESIC Registration Important?*/}
        <div className="container my-4">
          <h1 className="gst-heading">Why is ESIC Registration Important?</h1>
          <p className="gst-p">
            ESIC registration is one of the best schemes for securing the health
            and future of employees and their dependents. It was primarily
            introduced to offer security to workers employed in the private
            sector. Whether it’s an accident, illness, or any medical emergency,
            the ESIC scheme ensures that the employee or their family receives
            immediate treatment and financial relief.
          </p>
          <p className="gst-p">
            Employees can avail themselves of the scheme’s benefits multiple
            times during their working tenure, without any cap on frequency. In
            case of workplace injury, the employee is entitled to receive their
            full salary every month upon submitting the required documents. This
            government-backed initiative assists thousands of employees every
            year, enabling them to manage expensive medical treatments without
            financial stress.
          </p>
          <p className="gst-p">
            Moreover, any establishment with more than 10 employees must
            register with ESIC and file regular returns. This registration is
            mandatory for both employers and employees, ensuring transparency
            and accountability in employee welfare.
          </p>
        </div>

        {/** Who Must Register for ESIC? */}
        <div className="container my-4">
          <h1 className="gst-heading">Who Must Register for ESIC?</h1>

          <p className="gst-p">ESIC registration is mandatory for:</p>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              Establishments or organizations employing 10 or more workers
            </li>
            <li className="list-item">
              Employees earning a gross monthly wage of ₹21,000 or less
            </li>
            <li className="list-item">
              Businesses including factories, shops, hotels, restaurants,
              cinemas, newspapers, schools, colleges, and other establishments
              specified under the Act
            </li>
          </ul>

          <p className="gst-p">
            Employees earning above ₹21,000 per month are not compulsorily
            covered under ESIC. However, they have the option to voluntarily opt
            in, depending on the company’s internal policy. If they choose to
            participate, the necessary deductions can be made from their salary
            accordingly.
          </p>
          <p className="gst-p">
            Even smaller businesses employing fewer than 10 people can choose to
            register voluntarily under ESIC to extend social security benefits
            to their staff and stay ahead in compliance.
          </p>
        </div>

        {/** Key Benefits of ESIC Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">Key Benefits of ESIC Registration</h1>
          <p className="gst-p">
            The Employees’ State Insurance Scheme offers a wide range of
            benefits to both employees and employers, making it one of the most
            comprehensive social security initiatives in India. The aim is not
            just to provide financial assistance during illness or injury but to
            create a safety net that promotes a healthier, more secure
            workforce.
          </p>

          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              <strong>Comprehensive Medical Coverage</strong> <br></br>ESIC
              provides complete medical care and treatment to insured employees
              and their dependent family members. This includes access to
              hospitals, dispensaries, specialists, and even super-specialty
              treatment in tie-up hospitals—without any extra cost. Coverage
              starts from day one of ESIC registration.
            </li>
            <li>
              <strong>Maternity Benefits</strong> <br></br>Working women
              enrolled under ESIC are entitled to paid maternity leave for up to
              26 weeks, along with medical care before and after childbirth. In
              case of complications, additional benefits or extended leave may
              also be granted based on medical advice.
            </li>
            <li>
              <strong>Sickness Benefits</strong>
              <br></br>Employees suffering from illness and temporarily unable
              to work are eligible for cash compensation equal to 70% of their
              wages for up to 91 days per year, provided they have contributed
              for a minimum number of days in the contribution period.
            </li>
            <li>
              <strong>
                Work-Related Injury Benefits (Employment Injury Benefits)
              </strong>
              <br></br>If an employee gets injured while performing job duties,
              ESIC provides complete wage compensation (100%) during the
              recovery period. This ensures that the injured worker or their
              family doesn’t face financial hardship during treatment or
              rehabilitation.
            </li>
            <li>
              <strong>Disability Benefits</strong>
              <br></br>
              {/* Numbered List */}
              <ul className="container-list my-10">
                <li className="list-item">
                  Temporary Disablement: If an employee is temporarily disabled,
                  they receive full wage compensation until recovery.
                </li>
                <li className="list-item">
                  Permanent Disablement: In the case of permanent disability,
                  ESIC provides a monthly pension for life, depending on the
                  extent of disability.
                </li>
              </ul>
            </li>
            <li>
              <strong>Dependents’ Benefits</strong>
              <br></br>In unfortunate cases where an employee dies due to an
              employment-related injury or illness, dependents such as spouse,
              children, or parents are entitled to a monthly pension. This
              benefit helps families remain financially stable even after losing
              their breadwinner.
            </li>
            <li>
              <strong>Funeral Expenses</strong>
              <br></br>A fixed amount (currently up to ₹15,000) is paid as
              funeral expense reimbursement to the family of the deceased
              insured person. This amount helps cover basic cremation or burial
              costs during difficult times.
            </li>
            <li>
              <strong>Confinement Expenses</strong>
              <br></br>If the insured woman or wife of an insured man delivers a
              child at a place where ESIC medical facilities are not available,
              a fixed amount is provided for delivery expenses.
            </li>
            <li>
              <strong>Rehabilitation Services</strong>
              <br></br>For those who suffer from long-term illness, permanent
              injuries, or disabilities, ESIC offers vocational training and
              rehabilitation support, helping them regain employment
              capabilities.
            </li>
          </ol>
        </div>

        {/** Documents Required for ESIC Registration */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Documents Required for ESIC Registration
          </h1>

          {/* Numbered List */}
          <ol className="text-start  small-list">
            <li>
              Registration certificate under Shops & Establishments Act or
              Factories Act
            </li>
            <li>PAN Card of the business and employer</li>
            <li>Address proof of the company premises</li>
            <li>Bank account details of the business</li>
            <li>Employee details including:</li>
            {/* Numbered List */}
            <ul className="container-list my-10">
              <li className="list-item">
                Name, date of joining, salary, designation
              </li>
              <li className="list-item">Aadhaar and PAN card copies</li>
            </ul>
            <li>Digital signature of the employer</li>
            <li>Recent wage registers and attendance register</li>
          </ol>
        </div>

        {/** ESIC Contribution Rates */}
        <div className="container my-4">
          <h1 className="gst-heading">ESIC Contribution Rates</h1>

          <p className="gst-p">
            The ESIC scheme is contributory in nature, meaning both the employer
            and employee are required to contribute to the Employees’ State
            Insurance Fund. These contributions are made monthly at specified
            rates, which may be revised by the government from time to time.
          </p>

          <p className="gst-p">
            Here are the current applicable contribution rates (as of FY
            2024–25):
          </p>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              <strong>Employee’s Contribution: </strong>
              <br></br>The employee contributes 0.75% of their basic monthly
              wages towards the ESIC Fund.
            </li>
            <li className="list-item">
              <strong>Employer’s Contribution: </strong>
              <br></br>The employer contributes 3.25% of the basic wages paid to
              each employee.
            </li>
          </ul>

          <p className="gst-p">
            Note: ESIC contributions are mandatory only for employees earning a
            gross monthly wage of ₹21,000 or less. Employees earning above this
            threshold can voluntarily opt-in to the scheme, depending on company
            policy.
          </p>

          <p className="gst-p">
            The timely and accurate deposit of these contributions ensures
            uninterrupted benefits like medical care, sickness allowance,
            maternity benefits, and more.
          </p>
        </div>

        {/** Discover How Easy ESIC Compliance Can Be */}
        <div className="container my-4">
          <h1 className="gst-heading">
            Discover How Easy ESIC Compliance Can Be
          </h1>

          <p className="gst-p">
            Managing your team’s social security benefits shouldn’t feel
            overwhelming. If you’re exploring ESIC Registration or want to
            understand how to stay compliant without the hassle, you’re in the
            right place.
          </p>

          <p className="gst-p">
            With expert guidance from a trusted ESIC Consultant & CA firm In
            Pune, you can:
          </p>

          {/* Numbered List */}
          <ul className="container-list my-10">
            <li className="list-item">
              Understand your responsibilities under the ESIC Act
            </li>
            <li className="list-item">
              Register your organization without delays
            </li>
            <li className="list-item">
              Stay ahead on ESIC return filing and compliance timelines
            </li>
            <li className="list-item">
              Support your team with the benefits they deserve
            </li>
          </ul>

          <p className="gst-p">
            Thousands of businesses like yours are simplifying their compliance
            journey while creating a safer, more supportive workplace. Would you
            like to do the same? Get personalized help—backed by experience and
            updated knowledge of current ESIC laws.
          </p>
        </div>
      </div>
    </div>
  );
}
