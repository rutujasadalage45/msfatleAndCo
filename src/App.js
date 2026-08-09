import "./App.css";

import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./layout/Navbar";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  BrowserRouter,
} from "react-router-dom";
import Home from "./pages/Home";
import Footer from "./pages/Footer";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import GSTRegistration from "./pages/services/business_reg/GSTRegistration.js";
import UdyamRegistration from "./pages/services/business_reg/UdyamRegistration.js";
import PFRegistration from "./pages/services/business_reg/PFRegistration.js";
import ESIC_Registration from "./pages/services/business_reg/ESIC_Registration.js";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route exact path="/" element={<Home></Home>}></Route>

          <Route
            exact
            path="/gstRegistration"
            element={<GSTRegistration></GSTRegistration>}
          ></Route>
          <Route
            exact
            path="/udyamRegistration"
            element={<UdyamRegistration></UdyamRegistration>}
          ></Route>
          <Route
            exact
            path="/PFRegistration"
            element={<PFRegistration></PFRegistration>}
          ></Route>

          <Route
            exact
            path="/ESIC-Registration"
            element={<ESIC_Registration></ESIC_Registration>}
          ></Route>

          <Route exact path="/aboutUs" element={<AboutUs></AboutUs>}></Route>
          <Route exact path="/contact" element={<Contact></Contact>}></Route>
        </Routes>
      </BrowserRouter>
      <Footer></Footer>
    </div>
  );
}

export default App;
