import React from "react";

import contactImg from "../resources/ESIC_Reg.png"; // your image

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
      </div>
    </div>
  );
}
