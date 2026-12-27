import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  ShoppingBag,
} from "lucide-react";
import Navbar from "../components/Navbar";

const Profile = () => {
  const navigate = useNavigate();

  const [user] = useState(() => {
    const data = localStorage.getItem("isActive");

    if (!data || data === "undefined") {
      return null;
    }

    try {
      const parsedData = JSON.parse(data);

      if (!parsedData || !parsedData.UserName || !parsedData.UserEmail) {
        return null;
      }

      return parsedData;
    } catch {
      return null;
    }
  });

  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!user) {
      localStorage.removeItem("isActive");
      navigate("/register", { replace: true });
      return;
    }

    const frame = requestAnimationFrame(() => {
      setShowContent(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isActive");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F5F7F2] px-4 py-10 sm:px-6 lg:py-16">
        <div
          className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          {/* PAGE HEADING */}
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold tracking-[3px] text-green-700">
                YOUR POTENTIAL ACCOUNT
              </p>

              <h1 className="text-3xl font-black tracking-tight text-[#101510] sm:text-4xl">
                Good to see you, {user.UserName.split(" ")[0]}.
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Your fitness journey continues here.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <span className="h-2 w-2 rounded-full bg-[#8BEA20]" />
              Account active
            </div>
          </div>

          {/* PROFILE CARD */}
          <div className="overflow-hidden rounded-3xl border border-gray-200/70 bg-white shadow-[0_12px_45px_rgba(0,0,0,0.04)]">
            {/* DARK PROFILE HEADER */}
            <div className="relative overflow-hidden bg-[#101510] px-6 py-10 text-white sm:px-10 sm:py-12">
              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#8BEA20]/10" />
              <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-[#8BEA20]/10" />
              <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#8BEA20]/5 blur-3xl" />

              <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-center">
                {/* AVATAR */}
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-[5px] border-white/10 bg-[#8BEA20] text-[#101510] shadow-lg sm:h-28 sm:w-28">
                  <UserRound size={52} strokeWidth={1.7} />
                </div>

                {/* USER INFORMATION */}
                <div className="min-w-0 flex-1">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-[#8BEA20]/30 bg-[#8BEA20]/10 px-3 py-1 text-[10px] font-bold tracking-[2px] text-[#8BEA20]">
                      MEMBER
                    </span>

                    <span className="flex items-center gap-1.5 text-xs text-gray-400">
                      <ShieldCheck size={15} className="text-[#8BEA20]" />
                      Registered account
                    </span>
                  </div>

                  <h2 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
                    {user.UserName}
                  </h2>

                  <p className="mt-2 break-all text-sm text-gray-400">
                    {user.UserEmail}
                  </p>
                </div>
              </div>
            </div>

            {/* ACCOUNT INFORMATION */}
            <div className="p-6 sm:p-10">
              <div className="mb-7">
                <h3 className="text-lg font-bold text-[#101510]">
                  Account information
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Your personal details associated with this account.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* NAME */}
                <div className="group rounded-2xl border border-gray-200 bg-[#FAFBF9] p-5 transition duration-300 hover:border-[#8BEA20]/60 hover:bg-white">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8BEA20]/15 text-[#101510]">
                      <UserRound size={20} />
                    </div>

                    <span className="text-[10px] font-bold tracking-[2px] text-gray-400">
                      PERSONAL
                    </span>
                  </div>

                  <p className="mb-2 text-xs font-semibold text-gray-500">
                    FULL NAME
                  </p>

                  <p className="break-words text-base font-bold text-[#101510]">
                    {user.UserName}
                  </p>
                </div>

                {/* EMAIL */}
                <div className="group rounded-2xl border border-gray-200 bg-[#FAFBF9] p-5 transition duration-300 hover:border-[#8BEA20]/60 hover:bg-white">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8BEA20]/15 text-[#101510]">
                      <Mail size={20} />
                    </div>

                    <span className="text-[10px] font-bold tracking-[2px] text-gray-400">
                      CONTACT
                    </span>
                  </div>

                  <p className="mb-2 text-xs font-semibold text-gray-500">
                    EMAIL ADDRESS
                  </p>

                  <p className="break-all text-base font-bold text-[#101510]">
                    {user.UserEmail}
                  </p>
                </div>
              </div>

              {/* BOTTOM ACTIONS */}
              <div className="mt-9 flex flex-col justify-between gap-4 border-t border-gray-100 pt-7 sm:flex-row sm:items-center">
                <div>
                  <p className="font-bold text-[#101510]">
                    Ready for your next step?
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    Explore products and keep moving forward.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button
                    onClick={() => navigate("/products")}
                    className="group flex items-center justify-center gap-2 rounded-xl bg-[#8BEA20] px-6 py-3.5 text-sm font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-[#75d414] hover:shadow-lg hover:shadow-[#8BEA20]/20 active:translate-y-0"
                  >
                    <ShoppingBag size={18} />
                    EXPLORE PRODUCTS
                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-6 py-3.5 text-sm font-bold text-gray-600 transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <LogOut size={18} />
                    LOGOUT
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <p className="mt-7 text-center text-xs font-medium tracking-wide text-gray-400">
            POTENTIAL — BUILD YOUR POTENTIAL. EVERY SINGLE DAY.
          </p>
        </div>
      </main>
    </>
  );
};

export default Profile;
