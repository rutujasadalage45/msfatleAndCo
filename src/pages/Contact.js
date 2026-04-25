import React, { useRef } from "react";
import bg from "../resources/contact6.png"; // your image
import contactImg from "../resources/contactUs5.png"; // your image
import emailjs from "@emailjs/browser";

export default function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ueu9jz1", // "YOUR_SERVICE_ID"
        "template_ijegag9", // "YOUR_TEMPLATE_ID"
        form.current,
        "tcCABA2_e_raWAcS0" //"YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          alert("Message sent successfully!");
        },
        () => {
          alert("Failed to send message");
        }
      );
  };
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
          className="fw-bold"
          style={{
            maxWidth: "1440px",
            textAlign: "left",
            fontSize: "40px",
            marginTop: "20px",
            marginLeft: "20px",
            color: "white",
          }}
        >
          Contact Us
        </h1>
        <h2
          style={{
            maxWidth: "1440px",
            textAlign: "left",
            fontSize: "20px",
            marginTop: "20px",
            marginLeft: "25px",
            color: "white",
          }}
        >
          Home → Contact Us
        </h2>
      </div>
      <div className="container my-5">
        {/* Heading */}

        <h1
          className="fw-bold"
          style={{ maxWidth: "1440px", textAlign: "left", fontSize: "30px" }}
        >
          Reach us for Chartered Accounting Services
        </h1>
        <p
          className="text-muted mb-4"
          style={{
            maxWidth: "1440px",
            textAlign: "left",
            fontSize: "17px",
            color: "rgb(0, 0, 0)",
            fontWeight: "500",
          }}
        >
          Even though we are a firm of Chartered Accountants at Ichalkaranji,
          with our services of online consultation and ‘No Need to Visit’
          approach for our clients, we act as any CA Near Me for our prospective
          clients located anywhere on the globe.
        </p>

        {/* Dummy code*/}
        <div className="shadow container" style={{ padding: "10px 10px" }}>
          <div className="row g-4">
            <div className="input-contact col-md-4">
              <div className="card-input-contact shadow-lg p-3">
                {/* card 1 content */}
                <h4
                  className="fw-bold mb-3 text-primary"
                  style={{ marginTop: "20px" }}
                >
                  MS Fatle & Co.
                </h4>

                <p className="text-muted">
                  Trusted Chartered Accountants providing services in ITR
                  Filing, GST, Audit & Financial Consulting.
                </p>

                <hr />

                <p className="mb-3">
                  📍 <strong>Address</strong>
                  <br />
                  Gurukul Colony, near Swami apartment, Ichalkaranji 416115
                </p>

                <p className="mb-3">
                  📞 <strong>Phone</strong>
                  <br />
                  <a href="tel:9503433507" className="text-decoration-none">
                    9503433507
                  </a>
                </p>

                <p className="mb-3">
                  ✉️ <strong>Email</strong>
                  <br />
                  <a
                    href="mailto:msfatle.co@gmail.com"
                    className="text-decoration-none"
                  >
                    msfatle.co@gmail.com
                  </a>
                </p>

                <p className="mb-3">
                  🕒 <strong>Working Hours</strong>
                  <br />
                  Mon - Sat: 10:00 AM - 7:00 PM
                </p>

                <p className="mb-0">
                  💬 <strong>WhatsApp</strong>
                  <br />
                  <a
                    href="https://wa.me/919503433507"
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success btn-sm mt-1"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </div>

            <div className="col-md-8">
              <div className="card-contact-post shadow p-4">
                {/* card 2 content */}
                <h1 className="msg-heading">Send Your Message Us</h1>
                <p className="subtitle">
                  Your email address will not be published
                </p>
                <form
                  className="submitForm"
                  action="mailto:msfatle.co@gmail.com"
                  method="post"
                  ref={form}
                  onSubmit={sendEmail}
                >
                  <div className="row">
                    <input
                      type="text"
                      name="user_name"
                      placeholder="Name"
                      required
                    />
                    <input
                      type="text"
                      name="user_phone"
                      placeholder="Phone"
                      required
                    />
                    <input
                      type="email"
                      name="user_email"
                      placeholder="Email"
                      required
                    />
                    <textarea
                      name="message"
                      placeholder="Comment"
                      rows="6"
                      required
                    ></textarea>
                  </div>

                  <button className="submitButton" type="submit">
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Dummy code*/}

        {/* Google MAP */}
        <div
          className="card shadow-lg border-0 p-2 h-100 my-3"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.56)",
            padding: "10px 10px",
            maxWidth: "1500px",
            maxHeight: "1000px",
          }}
        >
          <iframe
            title="map"
            src="https://www.google.com/maps?q=MS%20Fatle%20%26%20Co%20&output=embed"
            width="100%"
            height="250"
            style={{ borderRadius: "10px", border: 0 }}
            loading="lazy"
          ></iframe>

          <div className="text-center mt-3">
            <a
              href="https://maps.app.goo.gl/Dt3trZWFincZcZGAA"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-primary btn-sm"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
