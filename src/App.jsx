import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route
} from "react-router-dom";

// Navbar & Sections
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Why from "./components/Why";
import Team from "./components/Team";
import Footer from "./components/Footer";
import Loan from "./components/Loan";
import Gallery from "./components/Gallery";
import Company from "./pages/Company";

// Pages for Hero button navigation
import Apply from "./pages/Apply";
import Deposits from "./pages/Deposits";
import Calculator from "./pages/Calculator";
import Eligibility from "./pages/Eligibility";
import Contact from "./pages/Contact";
import Aboutus from "./pages/Aboutus";
import Mission from "./pages/Mission";
import Policies from "./pages/Policies";
import BoardMembers from "./pages/BoardMembers";

// Auth Pages
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <Router>
      <Navbar />

      <Routes>

        {/* HOME PAGE: Hero + sections */}
        <Route
          path="/"
          element={
            <>
              <Hero />
              <About />
              <Services />
              <Why />
              <Team />
              <Footer />
            </>
          }
        />

        {/* ROUTES FOR HERO BUTTONS */}
        <Route path="/about" element={<Aboutus />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/deposits" element={<Deposits />} />
        <Route path="/calculator" element={<Calculator />} />
        <Route path="/loans" element={<Loan />} />
        <Route path="/eligibility" element={<Eligibility />} />
        <Route path="/contact" element={<Contact />} />

        {/* AUTH ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/loan" element={<Loan />} />
        <Route path="/Contactus" element={<Contact />} />
        <Route path="/Gallery" element={<Gallery />} />
        <Route path="/aboutus" element={<Aboutus/>} />
        <Route path="/board" element={<BoardMembers />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/policies" element={<Policies />} />
        <Route path="/board" element={< BoardMembers />} />
        <Route path="/company" element={< Company />} />
        <Route path="/services" element={< Services />} />

      </Routes>
    </Router>
  );
}

export default App;