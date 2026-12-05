import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import animeshAvatar from "@/assets/team/animesh-avatar.jpg";
import supritomAvatar from "@/assets/team/supritom-avatar.jpg";
import yuvrajAvatar from "@/assets/team/yuvraj-avatar.jpg";
import optimusAvatar from "@/assets/team/optimus07-avatar.jpg";
import logo from "@/assets/logo-new.png";
import { ShieldCheck, CreditCard, MessageSquare } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — ObrixCloud" },
      {
        name: "description",
        content:
          "We build the cloud we would want to host on. Learn about ObrixCloud's mission, journey, principles, and the team powering next-generation high-performance hosting.",
      },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "[1,500]+", label: "Customers served" },
  { value: "[3,200]", label: "Game servers hosted" },
  { value: "[99.9]%", label: "Measured uptime" },
  { value: "[04]", label: "Team members" },
];

const journeyMilestones = [
  {
    year: "[2024]",
    title: "The idea",
    description:
      "ObrixCloud started out of frustration with predatory hosting providers, oversold nodes, and bot-driven support. We set out to build an infrastructure standard that guarantees true 1:1 dedicated silicon and complete transparency.",
  },
  {
    year: "[2024]",
    title: "First launch",
    description:
      "We deployed our first bare-metal server fleet powered by high-frequency AMD Ryzen and Intel Xeon processors, welcoming our first 100 gaming communities and delivering constant 20 TPS without compromise.",
  },
  {
    year: "[2025]",
    title: "Growing with the community",
    description:
      "Expanded our footprint across multi-region data centers (India, Germany, USA, Singapore), introduced enterprise NVMe Gen4 VPS nodes, custom Discord bot hosting, and automated DDoS mitigation.",
  },
  {
    year: "TODAY",
    title: "Where we are now",
    description:
      "Powering thousands of mission-critical game servers, developer sandboxes, and enterprise workloads worldwide — backed by 24/7 human engineering and direct founder accountability.",
  },
];

const principles = [
  {
    num: "01",
    icon: ShieldCheck,
    title: "Reliability first",
    description:
      "Zero overselling, true dedicated memory, and strict hardware isolation ensure your servers remain online with verified 99.9% uptime.",
  },
  {
    num: "02",
    icon: CreditCard,
    title: "Clear pricing",
    description:
      "Transparent billing with no hidden fees, unexpected bandwidth surcharges, or surprise renewal increases. What you see is what you pay.",
  },
  {
    num: "03",
    icon: MessageSquare,
    title: "Support that answers",
    description:
      "Real technical operators and founders responding on Discord and tickets with an average first-response time of under 15 minutes.",
  },
];

const teamMembers = [
  {
    name: "Animesh Chakraborty",
    role: "CEO & Founder",
    image: animeshAvatar,
    handle: "@animesh",
  },
  {
    name: "Supritom Nath",
    role: "CEO & Founder",
    image: supritomAvatar,
    handle: "@supritom",
  },
  {
    name: "Yuvraj",
    role: "CTO",
    image: yuvrajAvatar,
    handle: "@yuvraj",
  },
  {
    name: "Optimus07",
    role: "COO",
    image: optimusAvatar,
    handle: "@optimus07",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-foreground antialiased selection:bg-[#3B82F6]/30 selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-20 pb-24 space-y-28 sm:space-y-36">
        {/* ========================================================= */}
        {/* HERO SECTION                                             */}
        {/* ========================================================= */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center pt-4">
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B82F6] block">
                ABOUT OBRIXCLOUD
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]">
                We build the cloud we would want to host on.
              </h1>
            </div>

            <p className="font-ibm-plex text-[22px] text-zinc-400 leading-relaxed max-w-2xl">
              ObrixCloud provides developer-first, enterprise-grade cloud and game server hosting. We eliminate noisy neighbors, fake RAM allocations, and slow support so creators can scale without limits.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#journey"
                className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] px-7 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2563EB] hover:scale-105 active:scale-95 shadow-[0_0_25px_rgba(59,130,246,0.35)]"
              >
                Our journey
              </a>
              <a
                href="#team"
                className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 hover:border-white/35 active:scale-95"
              >
                Meet the team
              </a>
            </div>
          </div>

          {/* Right Logo Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-square rounded-[2.5rem] bg-gradient-to-br from-[#1D4ED8] via-[#2563EB] to-[#3B82F6] p-8 sm:p-12 shadow-[0_20px_70px_rgba(59,130,246,0.35)] flex items-center justify-center overflow-hidden group">
              {/* Subtle ambient light reflections */}
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-white/25 blur-3xl transition-transform duration-500 group-hover:scale-110" />
              <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-black/30 blur-2xl" />

              <img
                src={logo}
                alt="ObrixCloud"
                className="relative z-10 w-full h-full object-contain rounded-2xl drop-shadow-[0_15px_35px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* STATS SECTION                                             */}
        {/* ========================================================= */}
        <section className="border-y border-white/[0.08] py-10 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 text-left">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 90} direction="up">
                <div className="space-y-1.5">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono tracking-tight text-[#3B82F6] block">
                    {stat.value}
                  </span>
                  <span className="font-ibm-plex text-xs sm:text-sm text-zinc-400 font-medium block">
                    {stat.label}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* OUR JOURNEY                                               */}
        {/* ========================================================= */}
        <section id="journey" className="scroll-mt-24 space-y-12 sm:space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B82F6] block">
                OUR JOURNEY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                From one server to a platform built for modern creators &amp; gamers
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-10 sm:space-y-12 max-w-4xl">
            {journeyMilestones.map((item, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="up">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-8 items-start border-b border-white/[0.08] pb-8 sm:pb-10 last:border-b-0">
                  <div className="sm:col-span-3">
                    <span className="text-sm sm:text-base font-mono font-bold tracking-wider text-[#3B82F6]">
                      {item.year}
                    </span>
                  </div>
                  <div className="sm:col-span-9 space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-ibm-plex text-sm sm:text-base text-zinc-400 leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* WHAT GUIDES US (Principles matching PDF layout)           */}
        {/* ========================================================= */}
        <section className="space-y-12 sm:space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B82F6] block">
                WHAT GUIDES US
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                Principles we hold ourselves to
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {principles.map((principle, i) => {
              const Icon = principle.icon;
              return (
                <ScrollReveal key={i} delay={i * 120} direction="up">
                  <div className="flex items-start gap-4 group">
                    <div className="shrink-0 pt-0.5">
                      <Icon className="h-6 w-6 text-[#3B82F6] stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div className="space-y-1.5 min-w-0">
                      <span className="text-xs font-mono font-bold text-[#3B82F6] block tracking-wider">
                        {principle.num}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                        {principle.title}
                      </h3>
                      <p className="font-ibm-plex text-sm sm:text-base text-zinc-400 leading-relaxed pt-1">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* ========================================================= */}
        {/* THE TEAM                                                  */}
        {/* ========================================================= */}
        <section id="team" className="scroll-mt-24 space-y-12 sm:space-y-16">
          <ScrollReveal direction="up">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B82F6] block">
                THE TEAM
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                The people behind ObrixCloud
              </h2>
              <p className="font-ibm-plex text-[22px] text-zinc-400 leading-relaxed">
                Engineers, architects, and founders dedicated to transparent, uncompromising cloud hosting.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {teamMembers.map((member, i) => (
              <ScrollReveal key={i} delay={i * 100} direction="up">
                <div className="group space-y-4">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-zinc-950 border border-white/[0.08] shadow-xl transition-all duration-300 group-hover:border-[#3B82F6]/50 group-hover:shadow-[0_10px_30px_rgba(0,132,255,0.15)]">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight leading-snug">
                      {member.name}
                    </h3>
                    <p className="font-ibm-plex text-xs sm:text-sm text-[#3B82F6] font-medium mt-0.5">
                      {member.role}
                    </p>
                    <span className="text-[11px] font-mono text-zinc-500 block mt-0.5">
                      {member.handle}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* ========================================================= */}
        {/* READY TO BUILD CTA                                        */}
        {/* ========================================================= */}
        <section className="text-center pt-8 sm:pt-12 pb-6 space-y-6 max-w-3xl mx-auto">
          <ScrollReveal direction="up">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                Ready to build with ObrixCloud?
              </h2>
              <p className="font-ibm-plex text-[22px] text-zinc-400 leading-relaxed max-w-xl mx-auto">
                Spin up a high-performance game server or dedicated VPS in minutes.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                <Link
                  to="/game-hosting"
                  className="inline-flex items-center justify-center rounded-full bg-[#3B82F6] px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-[#2563EB] hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(59,130,246,0.4)]"
                >
                  Get started
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 hover:border-white/35 active:scale-95"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
