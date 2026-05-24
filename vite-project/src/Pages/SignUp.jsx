import React from "react";
import { useAuth0 } from "@auth0/auth0-react";
import {
  FaGoogle,
  FaFacebookF,
  FaUser,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

const SignUp = () => {
  const { loginWithRedirect } = useAuth0();
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF9F0] px-6 py-20">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[40px] bg-white shadow-2xl lg:grid-cols-2">
        {/* Left Side */}
        <div className="hidden flex-col justify-center bg-[#0C6967] p-14 text-white lg:flex">
          <h1 className="text-5xl font-black leading-tight">
            Welcome to <br />
            Foodie 🍜
          </h1>

          <p className="mt-6 text-lg leading-8 text-white/80">
            Discover delicious meals, order instantly, and enjoy modern food
            delivery experience with our platform.
          </p>

          <div className="mt-10 flex gap-4">
            <div className="rounded-3xl bg-white/10 px-6 py-4 backdrop-blur">
              🚀 Fast Delivery
            </div>

            <div className="rounded-3xl bg-white/10 px-6 py-4 backdrop-blur">
              🍔 Premium Food
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-14">
          {/* Heading */}
          <div className="mb-10">
            <h2 className="text-4xl font-black text-slate-900">
              Create Account
            </h2>

            <p className="mt-3 text-slate-500">
              Sign up to continue your food journey 🍕
            </p>
          </div>

          {/* Social Login */}
          <div className="grid gap-4 sm:grid-cols-2">
            {/* Google */}
            <button
              onClick={() => {
                loginWithRedirect();
              }}
              className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 font-bold text-slate-700 transition hover:bg-slate-50"
            >
              <FaGoogle className="text-red-500" />
              Google
            </button>

            {/* Facebook */}
            <button className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 px-5 py-4 font-bold text-slate-700 transition hover:bg-slate-50">
              <FaFacebookF className="text-blue-600" />
              Facebook
            </button>
          </div>

          {/* Divider */}
          <div className="my-8 flex items-center">
            <div className="h-px flex-1 bg-slate-200"></div>

            <span className="px-4 text-sm font-medium text-slate-400">OR</span>

            <div className="h-px flex-1 bg-slate-200"></div>
          </div>

          {/* Form */}
          <form className="space-y-5">
            {/* Username */}
            <div className="relative">
              <FaUser className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="text"
                placeholder="Username"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-5 outline-none transition focus:border-[#0C6967] focus:bg-white"
              />
            </div>

            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-5 outline-none transition focus:border-[#0C6967] focus:bg-white"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <FaLock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />

              <input
                type="password"
                placeholder="Password"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-14 pr-5 outline-none transition focus:border-[#0C6967] focus:bg-white"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-4 w-full rounded-2xl bg-[#0C6967] py-4 text-lg font-black text-white shadow-lg shadow-[#0C6967]/20 transition hover:-translate-y-1 hover:bg-[#095856]"
            >
              Create Account
            </button>
          </form>

          {/* Footer */}
          <p className="mt-8 text-center text-slate-500">
            Already have an account?{" "}
            <span className="cursor-pointer font-bold text-[#0C6967] hover:underline">
              Login
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
