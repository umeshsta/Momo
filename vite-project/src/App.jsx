import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Menu from "./Pages/Menu";
import Service from "./Pages/Service";
import AllergyAdvice from "./Pages/AllergyAdvice";
import NotFound from "./Pages/NotFound";
import MenuDetails from "./Pages/MenuDetails";
import Cart from "./Pages/Cart";
import Payment from "./Pages/Payment";
import Success from "./Pages/Success";
import Failure from "./Pages/Failure";
import SignUp from "./Pages/SignUp";
import Profile from "./Pages/Profile";
import Protected from "./Components/Protected";

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:id" element={<MenuDetails />} />
        <Route path="/service" element={<Service />} />
        <Route path="/allergy-advice" element={<AllergyAdvice />} />
        <Route path="/cart" element={<Protected><Cart /></Protected>} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<Success />} />
        <Route path="/failure" element={<Failure />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
