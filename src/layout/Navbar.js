import { Link, NavLink } from "react-router-dom";
import logo from "../resources/CA_logo.png";
import { useEffect, useRef, useState } from "react";

export default function Navbar() {
  const [showServices, setShowServices] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);

  const menuRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowServices(false);
        setActiveSubmenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="navbar-logo">
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="me-1 ms-4"
          />
        </div>
        <div className="container-fluid">
          <a className="navbar-brand" style={{ color: "green" }} href="/">
            Chartered Accountants
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <NavLink to="/" className="nav-link mx-4 ms-4">
                Home
              </NavLink>

              <NavLink to="/aboutUs" className="nav-link mx-4">
                About us
              </NavLink>

              {/* SERVICES DROPDOWN */}
              <li className="nav-item dropdown services-dropdown" ref={menuRef}>
                {/* Services Click */}
                <div
                  className="nav-link mx-2 text-center"
                  onClick={(e) => {
                    e.stopPropagation(); // ⭐ IMPORTANT
                    setShowServices(!showServices);
                  }}
                >
                  Services ▾
                </div>

                {/* MAIN MENU */}
                <ul
                  className={`services-menu ${
                    showServices ? "show-mobile" : ""
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* BUSINESS REGISTRATION */}
                  <li
                    className="submenu-parent"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveSubmenu(
                        activeSubmenu === "business" ? null : "business"
                      );
                    }}
                  >
                    <span>Business Registration ▸</span>

                    <ul
                      className={`submenu ${
                        activeSubmenu === "business" ? "show-mobile" : ""
                      }`}
                    >
                      <li onClick={() => setShowServices(false)}>
                        <Link to="/gstRegistration" className="dropdown-link">
                          GST Registration
                        </Link>
                      </li>

                      <li onClick={() => setShowServices(false)}>
                        <Link to="/udyamRegistration" className="dropdown-link">
                          MSME Udyam Registration
                        </Link>
                      </li>

                      <li onClick={() => setShowServices(false)}>
                        <Link to="/PFRegistration" className="dropdown-link">
                          PF Registration
                        </Link>
                      </li>

                      <li onClick={() => setShowServices(false)}>
                        <Link to="/ESIC-Registration" className="dropdown-link">
                          ESIC Registration
                        </Link>
                      </li>

                      <li>Professional Tax Registration</li>
                    </ul>
                  </li>

                  {/* Company Formation */}
                  <li
                    className="submenu-parent"
                    onClick={() =>
                      setActiveSubmenu(activeSubmenu === "tax" ? null : "tax")
                    }
                  >
                    Company Formation ▸
                    <ul
                      className={`submenu ${
                        activeSubmenu === "tax" ? "show-mobile" : ""
                      }`}
                    >
                      <li>Private Limited Company Registration</li>
                      <li>One Person Company (OPC)</li>
                      <li>Limited Liability Partnership(LLP)</li>
                      <li>Partnership Firm Registration</li>
                      <li>Section 8 Company-NGO</li>
                      <li>Sole Proprietorship Registration</li>
                    </ul>
                  </li>

                  {/* Audit & Assurance */}
                  <li
                    className="submenu-parent"
                    onClick={() =>
                      setActiveSubmenu(
                        activeSubmenu === "audit" ? null : "audit"
                      )
                    }
                  >
                    Audit & Assurance ▸
                    <ul
                      className={`submenu ${
                        activeSubmenu === "audit" ? "show-mobile" : ""
                      }`}
                    >
                      <li>Statutory Audit</li>
                      <li>Tax Audit</li>
                      <li>Stock Audit</li>
                      <li>LLP Audit</li>
                      <li>GST Audit</li>
                      <li></li>
                    </ul>
                  </li>

                  {/* Direct Tax */}
                  <li
                    className="submenu-parent"
                    onClick={() =>
                      setActiveSubmenu(
                        activeSubmenu === "directtax" ? null : "directtax"
                      )
                    }
                  >
                    Direct Tax ▸
                    <ul
                      className={`submenu ${
                        activeSubmenu === "directtax" ? "show-mobile" : ""
                      }`}
                    >
                      <li>ITR Filing-Income Tax Return</li>
                      <li>Income Tax Notice Reply Service</li>
                      <li>TDS Return Filing Services</li>
                      <li>Income Tax Consultancy</li>
                    </ul>
                  </li>

                  {/* Indirect Tax */}
                  <li
                    className="submenu-parent"
                    onClick={() =>
                      setActiveSubmenu(
                        activeSubmenu === "indirecttax" ? null : "indirecttax"
                      )
                    }
                  >
                    Indirect Tax ▸
                    <ul
                      className={`submenu ${
                        activeSubmenu === "indirecttax" ? "show-mobile" : ""
                      }`}
                    >
                      <li>GST Return Filing Services</li>
                      <li>GST Refund Services</li>
                      <li>GST Cancellation Services</li>
                      <li>GST Consultancy Services</li>
                    </ul>
                  </li>

                  {/* NRI Tax and Allied Services */}
                  <li
                    className="submenu-parent"
                    onClick={() =>
                      setActiveSubmenu(activeSubmenu === "nri" ? null : "nri")
                    }
                  >
                    NRI Tax and Allied Services ▸
                    <ul
                      className={`submenu ${
                        activeSubmenu === "nri" ? "show-mobile" : ""
                      }`}
                    >
                      <li>Residential Status for NRIs</li>
                      <li>NRI Income Tax Return Filing</li>
                      <li>Repatriation of Fund - 15CA, 15CB Certificate</li>
                      <li>Lower TDS Deduction Certificate</li>
                    </ul>
                  </li>
                </ul>
              </li>

              <NavLink to="/contact" className="nav-link mx-4">
                Contact
              </NavLink>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}
