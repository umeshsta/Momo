import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaTiktok } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { logout, user, isAuthenticated } = useAuth0();
  const navigate = useNavigate();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/90 shadow-xl backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10 lg:px-16">
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0C6967]/10">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-10 object-contain"
            />
          </div>

          <div>
            <h2 className="text-3xl font-black tracking-tight text-[#0C6967]">
              Momos
            </h2>

            <p className="text-xs uppercase tracking-[3px] text-slate-400">
              Food Delivery
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 lg:flex">
          <NavLink
            to="/about"
            className="font-semibold text-slate-500 transition hover:text-[#0C6967]"
          >
            About Us
          </NavLink>

          <NavLink
            to="/menu"
            className="font-semibold text-slate-500 transition hover:text-[#0C6967]"
          >
            Our Menu
          </NavLink>

          <NavLink
            to="/service"
            className="font-semibold text-slate-500 transition hover:text-[#0C6967]"
          >
            Our Services
          </NavLink>

          <NavLink
            to="/allergy-advice"
            className="font-semibold text-slate-500 transition hover:text-[#0C6967]"
          >
            Allergy Advice
          </NavLink>

          <NavLink
            to="/cart"
            className="font-semibold text-slate-500 transition hover:text-[#0C6967]"
          >
            Cart
          </NavLink>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* Social Icons */}
          <div className="hidden items-center gap-3 md:flex">
            <div className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition hover:-translate-y-1 hover:bg-[#1877F2] hover:text-white">
              <FaFacebook className="text-lg" />
            </div>

            <div className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition hover:-translate-y-1 hover:bg-black hover:text-white">
              <FaTiktok className="text-lg" />
            </div>

            <div className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl bg-slate-100 text-slate-500 transition hover:-translate-y-1 hover:bg-linear-to-r hover:from-pink-500 hover:to-orange-400 hover:text-white">
              <FaInstagramSquare className="text-lg" />
            </div>
          </div>

          {/* Contact Button */}
          <button className="rounded-2xl bg-linear-to-r from-[#D95103] to-[#FF6B35] px-6 py-3 font-bold text-white shadow-lg shadow-orange-200 transition hover:-translate-y-1 hover:shadow-xl">
            Contact Us
          </button>

          {/* Auth Button */}
          {user && isAuthenticated ? (
            <div className="flex items-center gap-4">
              {/* Profile Card */}
              <div
                onClick={() => navigate("/profile")}
                className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {/* User Image */}
                <div className="relative">
                  <img
                    src={user.picture}
                    alt={user.name}
                    className="h-12 w-12 rounded-full border-2 border-[#0C6967] object-cover"
                  />

                  {/* Online Dot */}
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500"></span>
                </div>

                {/* User Name */}
                <div className="hidden sm:block">
                  <h3 className="text-sm font-bold text-slate-900 transition group-hover:text-[#0C6967]">
                    {user.name}
                  </h3>
                </div>
              </div>

              {/* Logout Button */}
              <button
                onClick={() =>
                  logout({
                    logoutParams: {
                      returnTo: window.location.origin,
                    },
                  })
                }
                className="rounded-2xl border border-red-200 bg-red-50 px-5 py-3 font-bold text-red-500 transition duration-300 hover:-translate-y-1 hover:bg-red-100 hover:shadow-lg"
              >
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/signup"
              className="rounded-2xl border border-[#0C6967]/20 bg-[#0C6967]/5 px-5 py-3 font-bold text-[#0C6967] transition duration-300 hover:-translate-y-1 hover:bg-[#0C6967] hover:text-white hover:shadow-lg"
            >
              Sign Up
            </NavLink>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
