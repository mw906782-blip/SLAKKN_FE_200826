import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Target,
  Dumbbell,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Zap,
} from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "We believe quality matters. Every product should meet the standards our customers expect.",
    },
    {
      icon: Target,
      title: "Stay Focused",
      description:
        "Real progress comes from setting goals, staying disciplined, and showing up consistently.",
    },
    {
      icon: Dumbbell,
      title: "Push Beyond",
      description:
        "Challenge your limits, embrace the process, and keep working towards a stronger you.",
    },
    {
      icon: TrendingUp,
      title: "Keep Growing",
      description:
        "Every small improvement counts. Progress is built one step at a time.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F5F7F2]">
        {/* HERO SECTION */}
        <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#101010] px-6 py-20 text-white md:px-16">
          {/* Background Decoration */}
          <div className="absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#8BEA20]/10 blur-[100px]"></div>

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
            <div>
              <p className="mb-6 flex items-center gap-3 text-sm font-semibold uppercase tracking-[5px] text-[#8BEA20]">
                <span className="h-[2px] w-10 bg-[#8BEA20]"></span>
                Who We Are
              </p>

              <h1 className="text-5xl font-black leading-tight md:text-7xl">
                BUILT TO
                <br />
                <span className="text-[#8BEA20]">PUSH</span>
                <br />
                BEYOND.
              </h1>

              <p className="mt-7 max-w-lg text-base leading-8 text-gray-400">
                We believe your potential has no limits. Discover a fitness
                lifestyle built around discipline, consistency, and progress.
              </p>

              <button
                onClick={() => navigate("/products")}
                className="mt-9 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-7 py-4 font-bold text-black transition hover:bg-[#75d414]"
              >
                EXPLORE PRODUCTS
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Hero Visual */}
            <div className="relative flex min-h-[330px] items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full border border-[#8BEA20]/20 md:h-96 md:w-96"></div>

              <div className="absolute h-56 w-56 rounded-full border border-[#8BEA20]/30 md:h-72 md:w-72"></div>

              <div className="relative flex h-52 w-52 rotate-[-8deg] items-center justify-center rounded-3xl border border-[#8BEA20]/30 bg-[#8BEA20]/10 shadow-[0_0_80px_rgba(139,234,32,0.12)] md:h-64 md:w-64">
                <div className="text-center">
                  <Zap size={65} className="mx-auto mb-4 text-[#8BEA20]" />
                  <h2 className="text-4xl font-black tracking-widest">
                    POTENTIAL
                  </h2>
                  <p className="mt-2 text-xs tracking-[5px] text-gray-400">
                    UNLOCK YOURSELF
                  </p>
                </div>
              </div>

              <div className="absolute bottom-0 right-0 rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-lg">
                <p className="text-xs uppercase tracking-widest text-gray-400">
                  Your journey
                </p>
                <p className="mt-1 font-bold text-[#8BEA20]">Starts Here.</p>
              </div>
            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="px-6 py-24 md:px-16">
          <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
            <div>
              <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-[#65B515]">
                Our Story
              </p>

              <h2 className="text-4xl font-black leading-tight text-gray-900 md:text-5xl">
                MORE THAN
                <br />
                JUST FITNESS.
              </h2>

              <div className="mt-7 h-1 w-20 rounded-full bg-[#8BEA20]"></div>

              <p className="mt-7 leading-8 text-gray-600">
                Potential is built on a simple belief: everyone has the ability
                to become better. It's not about where you start, but how
                consistently you work towards your goals.
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                From sports nutrition to fitness essentials, we bring together
                products that support an active lifestyle. Our aim is to make
                every step of your fitness journey count.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-[#101010] p-10 text-white md:p-14">
                <p className="text-sm font-semibold uppercase tracking-[4px] text-[#8BEA20]">
                  Our Philosophy
                </p>

                <h3 className="mt-8 text-4xl font-black leading-tight md:text-5xl">
                  PROGRESS
                  <br />
                  OVER
                  <br />
                  <span className="text-[#8BEA20]">PERFECTION.</span>
                </h3>

                <p className="mt-8 max-w-sm leading-7 text-gray-400">
                  Small efforts. Consistent habits. Stronger results. That's how
                  we believe progress is made.
                </p>

                <div className="mt-10 h-[2px] w-full bg-white/10">
                  <div className="h-full w-1/2 bg-[#8BEA20]"></div>
                </div>
              </div>

              <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-3xl bg-[#8BEA20]"></div>
            </div>
          </div>
        </section>

        {/* OUR VALUES */}
        <section className="bg-white px-6 py-24 md:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 text-center">
              <p className="mb-4 text-sm font-bold uppercase tracking-[4px] text-[#65B515]">
                What We Believe
              </p>

              <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
                OUR CORE VALUES<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-500">
                The principles that inspire everything we do and everything we
                stand for.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-gray-100 bg-[#F5F7F2] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#8BEA20] hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)]"
                  >
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#8BEA20]/20 text-gray-900 transition group-hover:bg-[#8BEA20]">
                      <Icon size={28} />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#101010] px-6 py-20 text-center text-white md:px-16">
          <p className="mb-5 text-sm font-bold uppercase tracking-[5px] text-[#8BEA20]">
            Your Time Is Now
          </p>

          <h2 className="text-4xl font-black md:text-6xl">
            UNLOCK YOUR
            <span className="text-[#8BEA20]"> POTENTIAL.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-400">
            Every journey starts with a decision. Make yours today and take the
            next step towards becoming better.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-9 inline-flex items-center gap-3 rounded-lg bg-[#8BEA20] px-8 py-4 font-bold text-black transition hover:bg-[#75d414]"
          >
            SHOP NOW
            <ArrowRight size={20} />
          </button>
        </section>
      </main>
    </>
  );
};

export default About;
