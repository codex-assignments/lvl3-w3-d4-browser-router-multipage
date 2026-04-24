import { useState } from "react";

import "./App.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import { Route, Routes } from "react-router";
import Dashboard from "./components/sales/Dashboard";
import ContactForm from "./components/contact/ContactForm";
import Home from "./components/home/Home";
import ProfileSettings from "./components/profile/ProfileSettings";
import ProfileDetails from "./components/profile/ProfileDetails";
import ProfileLayout from "./components/profile/ProfileLayout";

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sales" element={<Dashboard />} />
        <Route
          path="/test"
          element={<div>{5 < 6 ? <Home /> : <ContactForm />}</div>}
        />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="profile" element={<ProfileLayout />}>
          <Route index element={<ProfileDetails />} />
          <Route path="settings" element={<ProfileSettings />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
