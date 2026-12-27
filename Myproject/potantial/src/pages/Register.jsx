import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  UserPlus,
  ArrowRight,
  Dumbbell,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [showContent, setShowContent] = useState(false);

  const [userData, setUserData] = useState({
    UserName: "",
    UserEmail: "",
    UserPassword: "",
  });

  const [error, setError] = useState("");

  // Start the entrance animation when the page loads
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setShowContent(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("users") || "[]");

      if (!Array.isArray(users)) {
        users = [];
      }
    } catch {
      setError("Unable to read user data. Please try again.");
      return;
    }

    const existingUser = users.find(
      (user) =>
        user.UserEmail?.toLowerCase() ===
        userData.UserEmail.trim().toLowerCase()
    );

    if (existingUser) {
      setError("This email is already registered. Please login.");
      return;
    }

    const newUser = {
      UserName: userData.UserName.trim(),
      UserEmail: userData.UserEmail.trim(),
      UserPassword: userData.UserPassword,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    navigate("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F2] px-4 py-10 sm:px-6">
      <div className="grid w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-black/10 md:min-h-[680px] md:grid-cols-2">

        {/* LEFT SIDE - BRAND */}
        <div
          className={`relative flex flex-col justify-between overflow-hidden bg-[#101510] p-8 text-white transition-all duration-700 ease-out sm:p-12 lg:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "-translate-x-12 opacity-0"
          }`}
        >
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8BEA20] text-black">
                <Dumbbell size={23} />
              </div>

              <span className="text-xl font-black tracking-[4px]">
                POTENTIAL
              </span>
            </div>

            <div className="mt-16 sm:mt-24">
              <p className="mb-4 text-sm font-bold tracking-[4px] text-[#8BEA20]">
                YOUR JOURNEY STARTS HERE
              </p>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl">
                START
                <br />
                YOUR
                <br />
                JOURNEY<span className="text-[#8BEA20]">.</span>
              </h1>

              <p className="mt-7 max-w-sm text-base leading-8 text-gray-400">
                Build better habits, push your limits and become
                a stronger version of yourself. Your next chapter
                begins with one step.
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-12">
            <div className="mb-5 h-px w-full bg-white/10" />

            <p className="text-xs font-semibold tracking-[3px] text-gray-500">
              BUILD YOUR POTENTIAL. EVERY SINGLE DAY.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE - REGISTER FORM */}
        <div
          className={`flex flex-col justify-center p-7 transition-all delay-150 duration-700 ease-out sm:p-12 lg:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "translate-x-12 opacity-0"
          }`}
        >
          <div
            className={`mb-8 transition-all delay-300 duration-700 ease-out ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#8BEA20]/20 text-[#101510]">
              <UserPlus size={27} />
            </div>

            <p className="mb-2 text-sm font-bold tracking-[3px] text-green-700">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
              Join Potential.
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter your details below and get started with us.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Full Name
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10">
                <UserRound size={19} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  name="UserName"
                  placeholder="Enter your full name"
                  value={userData.UserName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10">
                <Mail size={19} className="shrink-0 text-gray-400" />

                <input
                  type="email"
                  name="UserEmail"
                  placeholder="Enter your email"
                  value={userData.UserEmail}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-4 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10">
                <Lock size={19} className="shrink-0 text-gray-400" />

                <input
                  type="password"
                  name="UserPassword"
                  placeholder="Create a password"
                  value={userData.UserPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm text-gray-900 outline-none placeholder:text-gray-400"
                />
              </div>

              <p className="mt-2 text-xs text-gray-400">
                Password must contain at least 6 characters.
              </p>
            </div>

            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#8BEA20] py-4 font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-[#75d414] hover:shadow-lg hover:shadow-[#8BEA20]/25 active:translate-y-0"
            >
              CREATE ACCOUNT

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </form>

          <div className="my-7 flex items-center gap-4">
            <div className="h-px flex-1 bg-gray-200" />
            <span className="text-xs font-medium text-gray-400">
              ALREADY A MEMBER?
            </span>
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <p className="text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-gray-900 transition-colors duration-200 hover:text-green-700"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;