import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Gamepad2, Server, Globe, Bot, ArrowRight, Zap, Shield,
  Clock, Cpu, MapPin, Activity, Plus, Minus,
} from "lucide-react";
import minecraftHero from "@/assets/hero/minecraft.jpg";
import vpsHero from "@/assets/hero/vps.jpg";
import webHero from "@/assets/hero/web.jpg";
import botHero from "@/assets/hero/bot.jpg";
import instantSetupBg from "@/assets/features/instant-setup.jpg";
import ddosShieldBg from "@/assets/features/ddos-protection.jpg";
import uptimeSlaBg from "@/assets/features/uptime-sla.jpg";
import supportOpsBg from "@/assets/features/support-ops.jpg";
import hardwareSiliconBg from "@/assets/features/hardware-silicon.jpg";
import globalLocationsBg from "@/assets/features/global-locations.jpg";
import { useCurrency } from "@/lib/currency";
import { LocationBanners } from "@/components/LocationBanners";
import { NetworkGlobe } from "@/components/NetworkGlobe";
import { ButtonSheen, PRIMARY_PILL_GRADIENT } from "@/components/ButtonSheen";

type TabKey = "minecraft" | "vps" | "web" | "bot";

const tabs: { key: TabKey; label: string; icon: typeof Gamepad2; href: string; title: string; subtitle: string; priceUsd: number; bg: string }[] = [
  {
    key: "minecraft", label: "Minecraft Hosting", icon: Gamepad2, href: "/minecraft",
    title: "Minecraft Server Hosting",
    subtitle: "High-performance Minecraft server hosting with DDoS protection and 24/7 support.",
    priceUsd: 38 / 86.5, bg: minecraftHero,
  },
  {
    key: "vps", label: "VPS Hosting", icon: Server, href: "/vps-hosting",
    title: "VPS Server Hosting",
    subtitle: "Full root access with dedicated resources, NVMe storage and Intel Platinum & AMD EPYC 7F72 processors.",
    priceUsd: 380 / 83, bg: vpsHero,
  },
  {
    key: "web", label: "Web Hosting", icon: Globe, href: "/web-hosting",
    title: "Web Hosting",
    subtitle: "Lightning-fast web hosting with cPanel, free SSL and unlimited bandwidth.",
    priceUsd: 95 / 83, bg: webHero,
  },
  {
    key: "bot", label: "Bot Hosting", icon: Bot, href: "/bot-hosting",
    title: "Discord Bot Hosting",
    subtitle: "24/7 uptime for your Discord bots with full Node.js, Python and Java support.",
    priceUsd: 30 / 83, bg: botHero,
  },
];

const ROTATION: TabKey[] = ["minecraft", "vps", "bot"];

export function HeroSection() {
  const [active, setActive] = useState<TabKey>("minecraft");
  const [paused, setPaused] = useState(false);
  const tab = tabs.find((t) => t.key === active)!;
  const { format } = useCurrency();

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setActive((cur) => {
        const idx = ROTATION.indexOf(cur);
        const next = idx === -1 ? 0 : (idx + 1) % ROTATION.length;
        return ROTATION[next];
      });
    }, 8000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section className="relative w-full overflow-hidden">
      {/* Crossfade background stack */}
      <div className="absolute inset-0">
        {tabs.map((t) => (
          <img
            key={t.key}
            src={t.bg}
            alt=""
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${active === t.key ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/40 to-background" />

      <div className="relative mx-auto flex min-h-[75vh] sm:min-h-[85vh] max-w-7xl flex-col items-center justify-center px-4 py-14 sm:py-24 text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs backdrop-blur-md">
          <tab.icon className="h-3.5 w-3.5" />
          <span>{tab.label}</span>
        </div>

        <h1 className="mb-3 max-w-4xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
          {tab.title}
        </h1>
        <p className="mx-auto mb-5 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground sm:mb-7">
          {tab.subtitle}
        </p>

        <p className="mb-6 text-lg font-semibold sm:mb-7 sm:text-xl">
          Starting at <span className="text-success">{format(tab.priceUsd)}</span>
          <span className="text-muted-foreground font-normal">/mo</span>
        </p>

        <Link
          to={tab.href}
          style={{ backgroundImage: PRIMARY_PILL_GRADIENT }}
          className="group relative mb-8 inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none sm:mb-12"
        >
          <ButtonSheen />
          <span className="relative">Get Started</span>
          <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
        </Link>

        {/* Tab pills */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/10 bg-black/40 p-1.5 backdrop-blur-md sm:gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setActive(t.key); setPaused(true); }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium transition sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${active === t.key
                ? "bg-white/10 text-white ring-1 ring-white/15"
                : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <t.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs sm:gap-6 sm:text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            99.9% Uptime
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            DDoS Protected
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            24/7 Support
          </span>
        </div>
      </div>
    </section>
  );
}

const features = [
  {
    num: "01",
    icon: Zap,
    title: "Instant Setup",
    desc: "Deployment in under 60 seconds. Automated provisioning begins the moment your payment is confirmed.",
    metric: "< 60s",
    metricLabel: "Provisioning Window",
    specTag: "< 60s Deploy",
    detail: "Immediate control panel and SFTP access with zero manual queues.",
    img: instantSetupBg,
  },
  {
    num: "02",
    icon: Shield,
    title: "DDoS Protection",
    desc: "Enterprise-grade mitigation capable of filtering up to 17Tbps+. Stay online through sustained volumetric floods.",
    metric: "17Tbps+",
    metricLabel: "Mitigation Capacity",
    specTag: "17Tbps+ Shield",
    detail: "Always-on Layer 3, 4, and 7 inline packet scrubbing.",
    img: ddosShieldBg,
  },
  {
    num: "03",
    icon: Activity,
    title: "99.9% Uptime",
    desc: "Tier 3+ certified datacenters engineered with redundant power, dual cooling loops, and multi-homed BGP links.",
    metric: "99.9%",
    metricLabel: "Verified SLA Target",
    specTag: "Tier 3+ SLA",
    detail: "Dual power feeds paired with multi-carrier BGP failover.",
    img: uptimeSlaBg,
  },
  {
    num: "04",
    icon: Clock,
    title: "24/7 Support",
    desc: "Real infrastructure specialists at your service. Average first response under 15 minutes across tickets and Discord.",
    metric: "< 15m",
    metricLabel: "Avg First Reply",
    specTag: "< 15m Reply",
    detail: "Direct engineer responses with zero scripted bot loops.",
    img: supportOpsBg,
  },
  {
    num: "05",
    icon: Cpu,
    title: "Powerful Hardware",
    desc: "Enterprise AMD Ryzen™ 9 9950X, AMD EPYC™ 7F72, and Intel Platinum silicon paired with ultra-fast Gen4 NVMe.",
    metric: "9950X",
    metricLabel: "Flagship Silicon",
    specTag: "Gen4 NVMe",
    detail: "Unshared RAM backed by Ryzen 9 9950X, EPYC 7F72, and Intel Platinum.",
    img: hardwareSiliconBg,
  },
  {
    num: "06",
    icon: MapPin,
    title: "Global Locations",
    desc: "Globally distributed edge hubs with tuned gaming and transit peering for low-jitter regional routes.",
    metric: "4 Hubs",
    metricLabel: "Edge Datacenters",
    specTag: "4 Global Hubs",
    detail: "Dedicated datacenter regions in India, Singapore, Germany, and California.",
    img: globalLocationsBg,
  },
];

export function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = features[activeIndex];

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-20 sm:py-28">
      {/* Unboxed atmospheric glow behind sticky telemetry stage */}
      <div className="pointer-events-none absolute left-0 top-24 h-80 w-80 rounded-full bg-[#3B82F6]/[0.07] blur-[120px]" />

      <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Sticky Editorial Anchor + Sculptural Metric Stage (Zero Boxes) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-primary">
            Platform Guarantees
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Cutting-Edge Features
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Bare-metal compute, high-frequency processors, and automated perimeter protection built without noisy-neighbor bottlenecks.
          </p>

          {/* Open Typographic Metric Focal Stage */}
          <div className="mt-8 border-t border-white/[0.08] pt-8">
            <div key={current.num} className="feature-metric-enter">
              <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                <span>{current.title}</span>
              </div>

              <div className="mt-3 bg-gradient-to-b from-white via-white to-sky-400/75 bg-clip-text text-5xl font-extrabold leading-none tracking-[-0.04em] text-transparent tabular-nums sm:text-6xl lg:text-7xl">
                {current.metric}
              </div>

              <div className="mt-2.5 font-mono text-xs uppercase tracking-[0.14em] text-sky-400">
                {current.metricLabel}
              </div>

              <p className="mt-3 text-sm text-zinc-300">
                {current.detail}
              </p>
            </div>

            {/* Laser-thin 1px optical indicator track */}
            <div className="mt-7 h-[1px] w-full overflow-hidden bg-white/[0.08]">
              <div
                className="h-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA] transition-all duration-300 ease-out motion-reduce:transition-none"
                style={{ width: `${((activeIndex + 1) / features.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Open Hairline-Divided Index (Zero Cards, Zero Icon Boxes) */}
        <div className="lg:col-span-7">
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {features.map((f, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={f.title}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden px-4 py-6 text-left transition-all duration-300 focus-visible:bg-white/[0.03] sm:gap-6 sm:px-6 sm:py-7 motion-reduce:transition-none ${isActive
                    ? "bg-gradient-to-r from-[#3B82F6]/[0.06] via-transparent to-transparent"
                    : "hover:bg-white/[0.015]"
                    }`}
                >
                  {/* Respective feature background artwork revealed at 65% opacity on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  >
                    <img
                      src={f.img}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-right opacity-[0.65] transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#05070c]/90 via-[#05070c]/45 to-transparent" />
                  </div>

                  {/* Vertical 2px electric-blue spine beam on active row */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-y-3 left-0 z-20 w-[2px] transition-all duration-300 motion-reduce:transition-none ${isActive ? "bg-[#3B82F6] opacity-100" : "bg-white/20 opacity-0 group-hover:opacity-40"
                      }`}
                  />

                  {/* Bare index + bare icon */}
                  <div className="relative z-10 flex shrink-0 items-center gap-3.5 pt-0.5 sm:gap-4">
                    <span
                      className={`font-mono text-xs tabular-nums transition-colors duration-300 ${isActive ? "font-semibold text-[#60A5FA]" : "text-zinc-400 group-hover:text-zinc-200"
                        }`}
                    >
                      {f.num}
                    </span>
                    <f.icon
                      className={`h-5 w-5 transition-all duration-300 motion-reduce:transition-none ${isActive
                        ? "scale-105 text-[#60A5FA]"
                        : "text-zinc-300 group-hover:text-white"
                        }`}
                    />
                  </div>

                  {/* Feature headline + open description */}
                  <div className="relative z-10 min-w-0 flex-1 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3
                        className={`text-lg font-bold tracking-tight transition-colors duration-300 sm:text-xl ${isActive ? "text-white" : "text-zinc-100 group-hover:text-white"
                          }`}
                      >
                        {f.title}
                      </h3>
                      <span
                        className={`shrink-0 font-mono text-xs tabular-nums transition-colors duration-300 ${isActive ? "text-[#60A5FA]" : "text-zinc-300 group-hover:text-white"
                          }`}
                      >
                        {f.specTag}
                      </span>
                    </div>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed transition-colors duration-300 ${isActive ? "text-zinc-200" : "text-zinc-300/90 group-hover:text-zinc-100"
                        }`}
                    >
                      {f.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const { format } = useCurrency();

  const services = [
    {
      category: "Game Infrastructure",
      title: "Minecraft Hosting",
      desc: "Dedicated AMD Ryzen 9 9950X threads, Gen4 NVMe storage, 17Tbps+ DDoS protection, and one-click modpacks tuned for steady 20 TPS.",
      href: "/minecraft",
      actionLabel: "View Minecraft plans",
      icon: Gamepad2,
      priceUsd: 38 / 86.5,
      img: minecraftHero,
    },
    {
      category: "KVM Virtualization",
      title: "VPS Hosting",
      desc: "Full KVM root access on Intel Platinum and AMD EPYC 7F72 processors with dedicated resources and unmetered 1 Gbps uplinks.",
      href: "/vps-hosting",
      actionLabel: "Configure VPS",
      icon: Server,
      priceUsd: 380 / 83,
      img: vpsHero,
    },
    {
      category: "Managed Web Stack",
      title: "Web Hosting",
      desc: "High-speed cPanel hosting powered by NVMe SSD storage, free SSL certificates, unlimited bandwidth, and one-click WordPress.",
      href: "/web-hosting",
      actionLabel: "Explore web hosting",
      icon: Globe,
      priceUsd: 1,
      img: webHero,
    },
    {
      category: "Persistent Containers",
      title: "Bot Hosting",
      desc: "Always-online Discord bot hosting on DDR4 3200MHz memory and PCIe Gen4 NVMe with full Node.js, Python, and Java support.",
      href: "/bot-hosting",
      actionLabel: "Deploy Discord bot",
      icon: Bot,
      priceUsd: 25 / 83,
      img: botHero,
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:py-24">
      <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-primary">
            Infrastructure Stack
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            Your Complete Hosting Solution
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          Purpose-built compute spanning bare-metal game worlds, isolated KVM virtual machines, cPanel web stacks, and 24/7 bot containers.
        </p>
      </div>

      <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07090f] md:grid-cols-2">
        {services.map((s) => (
          <Link
            key={s.title}
            to={s.href}
            className="group relative flex min-h-[220px] flex-col justify-between overflow-hidden border-b border-white/[0.08] p-7 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.02] focus-visible:bg-white/[0.03] sm:min-h-[248px] sm:p-9 md:[&:nth-child(n+3)]:border-b-0 md:odd:border-r md:odd:border-white/[0.08] motion-reduce:transition-none"
          >
            {/* Full-bleed photography at 100% opacity with readability scrim */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <img
                src={s.img}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover object-center opacity-100 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#07090f]/95 via-[#07090f]/72 to-[#07090f]/20" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#07090f]/55 via-transparent to-[#07090f]/55" />
            </div>

            {/* Top metadata bar: bare icon + discipline tag + currency-aware price */}
            <div className="relative z-10 flex items-center justify-between gap-4 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
              <div className="flex items-center gap-2.5">
                <s.icon className="h-[18px] w-[18px] text-sky-400 transition-colors duration-300 group-hover:text-sky-300 motion-reduce:transition-none" />
                <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-zinc-300 transition-colors duration-300 group-hover:text-white motion-reduce:transition-none">
                  {s.category}
                </span>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-zinc-200 transition-colors duration-300 group-hover:text-white motion-reduce:transition-none">
                From <span className="font-semibold text-white">{format(s.priceUsd)}</span>/mo
              </span>
            </div>

            {/* Editorial title + description */}
            <div className="relative z-10 my-6 max-w-md drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)] sm:my-7">
              <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-200/90 transition-colors duration-300 group-hover:text-white motion-reduce:transition-none">
                {s.desc}
              </p>
            </div>

            {/* Clean action cue */}
            <div className="relative z-10 inline-flex items-center gap-2 text-sm font-medium text-sky-400 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)] transition-colors duration-300 group-hover:text-sky-300 motion-reduce:transition-none">
              <span>{s.actionLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────  Game grid section  ───────────── */

import minecraftCard from "@/assets/games/minecraft-hero-wide.jpg";
import rustCard from "@/assets/games/rust.jpg";
import arkCard from "@/assets/games/ark.jpg";
import valheimCard from "@/assets/games/valheim.jpg";
import palworldCard from "@/assets/games/palworld.jpg";
import terrariaCard from "@/assets/games/terraria.jpg";
import cs2Card from "@/assets/games/cs2.jpg";
import fivemCard from "@/assets/games/fivem.jpg";
import hytaleCard from "@/assets/games/hytale.jpg";

const games = [
  { name: "Minecraft", img: minecraftCard, href: "/minecraft", priceUsd: 38 / 86.5, tag: "Most Popular" },
  { name: "Palworld", img: palworldCard, href: "/palworld", priceUsd: 350 / 86.5, tag: "Popular" },
  { name: "Counter-Strike 2", img: cs2Card, href: "/cs2", priceUsd: 100 / 86.5, tag: "Popular" },
  { name: "Hytale", img: hytaleCard, href: "/hytale", priceUsd: 110 / 86.5, tag: "New" },
  { name: "FiveM (GTA V)", img: fivemCard, href: "/fivem", priceUsd: 120 / 86.5, tag: "Popular" },
  { name: "Rust", img: rustCard, href: "/rust", priceUsd: 270 / 86.5, tag: "Popular" },
  { name: "ARK: Survival Evolved", img: arkCard, href: "/ark", priceUsd: 370 / 86.5, tag: "Popular" },
  { name: "Valheim", img: valheimCard, href: "/valheim", priceUsd: 100 / 86.5, tag: "Popular" },
  { name: "Terraria", img: terrariaCard, href: "/terraria", priceUsd: 28 / 86.5, tag: "Popular" },
];

export function GamesSection() {
  const { format } = useCurrency();

  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24">
      {/* Sleek subtle ambient background highlight - non-AI, ultra subtle dark glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-64 w-[640px] max-w-full rounded-full bg-sky-500/[0.03] blur-[120px]" />

      <div className="relative mb-12 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">Game Hosting</p>
        <h2 className="text-3xl font-bold md:text-4xl">Servers for every game</h2>
        <p className="mt-3 text-muted-foreground">Pre-configured panels, mod support and instant deployment.</p>
      </div>

      <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((g) => (
          <Link
            key={g.name}
            to={g.href}
            className="group relative block aspect-[16/10] overflow-hidden rounded-md border border-zinc-800/90 bg-[#090a0d] transition-all duration-300 hover:-translate-y-1 hover:border-zinc-500/80 hover:shadow-[0_12px_36px_rgba(0,0,0,0.85)]"
          >
            <img
              src={g.img}
              alt={g.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Smooth dark cinematic gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#08090c]/90 via-[#08090c]/20 to-transparent" />

            {/* Crisp top hairline highlight on hover */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-zinc-400/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Status / Category Tag */}
            {g.tag && (
              <span className="absolute right-3 top-3 rounded border border-zinc-700/80 bg-black/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-300 backdrop-blur-sm">
                {g.tag}
              </span>
            )}

            {/* Bottom info bar */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">{g.name}</h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Starting at <span className="font-semibold text-sky-400">{format(g.priceUsd)}</span>
                  <span className="text-zinc-500">/mo</span>
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded border border-zinc-800 bg-black/75 px-2.5 py-1 text-xs font-medium text-zinc-300 transition group-hover:border-zinc-600 group-hover:text-white">
                Explore <ArrowRight className="h-3 w-3 text-sky-400 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─────────────  Locations section  ───────────── */

export function LocationsSection() {
  return (
    <section className="relative mx-auto max-w-7xl px-4 py-24 overflow-hidden">
      {/* Dashed vertical guidelines across entire section (Cloudflare Blueprint Style) */}
      <div className="pointer-events-none absolute inset-0 z-0 flex justify-between overflow-hidden px-4">
        <div className="h-full border-r border-dashed border-zinc-800/40 w-0" />
        <div className="h-full border-r border-dashed border-zinc-800/40 w-0 hidden sm:block" />
        <div className="h-full border-r border-dashed border-zinc-800/40 w-0" />
        <div className="h-full border-r border-dashed border-zinc-800/40 w-0 hidden sm:block" />
        <div className="h-full border-r border-dashed border-zinc-800/40 w-0" />
      </div>

      <div className="relative mb-8 text-center z-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">Global Network</p>
        <h2 className="text-3xl font-bold md:text-5xl tracking-tight">Region: Earth</h2>
        <p className="mt-3 max-w-2xl mx-auto text-sm md:text-base text-muted-foreground">
          One unified global backbone for high-performance game servers, VPS and web workloads — close to your players, close to your data.
        </p>
      </div>

      <NetworkGlobe />
    </section>
  );
}

/* ─────────────  FAQ section  ───────────── */

const faqs = [
  { q: "How fast is server setup?", a: "Most servers are deployed automatically within 60 seconds of payment confirmation." },
  { q: "Do you offer DDoS protection?", a: "Yes — every plan includes enterprise-grade DDoS mitigation capable of filtering up to 17Tbps+." },
  { q: "Can I upgrade my plan later?", a: "Absolutely. You can upgrade resources any time from the panel; we prorate the difference automatically." },
  { q: "Which payment methods do you accept?", a: "We accept all major credit cards, UPI, PayPal and crypto." },
  { q: "Is there a money-back guarantee?", a: "Yes — we offer a tiered refund window up to 5 days on eligible services (100% within 12h, 90% within 24h, 80% within 48h, 50% within 5 days). See our refund policy for full details." },
  { q: "Do you support custom mods and plugins?", a: "Yes. You get full file access via SFTP and a one-click installer for popular mods and plugins." },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto max-w-4xl px-4 py-24">
      <div className="mb-10 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-primary">FAQ</p>
        <h2 className="text-3xl font-bold md:text-4xl">Frequently asked questions</h2>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="overflow-hidden rounded-2xl border border-white/5 bg-card/40">
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-white/[0.02]"
              >
                <span className="text-base font-medium">{f.q}</span>
                {isOpen ? <Minus className="h-4 w-4 shrink-0 text-primary" /> : <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />}
              </button>
              <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="overflow-hidden">
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────  CTA banner  ───────────── */

interface CtaWorld {
  id: string;
  name: string;
  headline: string;
  tagline: string;
  spec: string;
  ctaLabel: string;
  href: string;
  priceUsd: number;
  img: string;
  accentHex: string;
  headlineGradient: string;
  btnGradient: string;
}

const ctaWorlds: CtaWorld[] = [
  {
    id: "minecraft",
    name: "Minecraft",
    headline: "Minecraft realm.",
    tagline:
      "Consistent 20 TPS performance on AMD Ryzen 9 9950X threads with one-click Paper, Forge, and Fabric modpacks.",
    spec: "Ryzen 9 9950X with modpacks",
    ctaLabel: "Launch Minecraft",
    href: "/minecraft",
    priceUsd: 38 / 86.5,
    img: minecraftCard,
    accentHex: "#3B82F6",
    headlineGradient:
      "linear-gradient(90deg, #ffffff 0%, #93c5fd 35%, #3B82F6 52%, #ffffff 72%, #ffffff 100%)",
    btnGradient: "linear-gradient(135deg, #3B82F6, #2563EB)",
  },
  {
    id: "palworld",
    name: "Palworld",
    headline: "Palworld frontier.",
    tagline:
      "High-memory dedicated islands engineered for multiplayer exploration, automated backups, and seamless co-op.",
    spec: "High-memory co-op islands",
    ctaLabel: "Deploy Palworld",
    href: "/palworld",
    priceUsd: 350 / 86.5,
    img: palworldCard,
    accentHex: "#38BDF8",
    headlineGradient:
      "linear-gradient(90deg, #ffffff 0%, #7dd3fc 35%, #38BDF8 52%, #ffffff 72%, #ffffff 100%)",
    btnGradient: "linear-gradient(135deg, #38BDF8, #3B82F6)",
  },
  {
    id: "cs2",
    name: "Counter-Strike 2",
    headline: "CS2 arena.",
    tagline:
      "Competitive sub-tick servers on low-jitter network routes with CounterStrikeSharp and instant FastDL ready.",
    spec: "Sub-tick competitive nodes",
    ctaLabel: "Launch CS2",
    href: "/cs2",
    priceUsd: 100 / 86.5,
    img: cs2Card,
    accentHex: "#60A5FA",
    headlineGradient:
      "linear-gradient(90deg, #ffffff 0%, #bae6fd 35%, #60A5FA 52%, #ffffff 72%, #ffffff 100%)",
    btnGradient: "linear-gradient(135deg, #60A5FA, #3B82F6)",
  },
  {
    id: "fivem",
    name: "FiveM (GTA V)",
    headline: "FiveM city.",
    tagline:
      "Dedicated roleplay cities built for heavy custom frameworks, stable high-player sync, and always-on 17Tbps+ DDoS filtering.",
    spec: "Gen4 NVMe roleplay hosting",
    ctaLabel: "Deploy FiveM",
    href: "/fivem",
    priceUsd: 120 / 86.5,
    img: fivemCard,
    accentHex: "#2563EB",
    headlineGradient:
      "linear-gradient(90deg, #ffffff 0%, #93c5fd 35%, #60a5fa 52%, #3B82F6 70%, #ffffff 100%)",
    btnGradient: "linear-gradient(135deg, #2563EB, #3B82F6)",
  },
];

const CTA_CYCLE_MS = 5200;

export function CTASection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isSectionHovered, setIsSectionHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { format } = useCurrency();

  const world = ctaWorlds[activeIdx];

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % ctaWorlds.length);
    }, CTA_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    el.style.setProperty("--mx", `${x.toFixed(1)}%`);
    el.style.setProperty("--my", `${y.toFixed(1)}%`);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setIsSectionHovered(false);
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsPaused(true);
        setIsSectionHovered(true);
      }}
      onMouseLeave={handleMouseLeave}
      style={{ "--mx": "68%", "--my": "46%" } as React.CSSProperties}
      className="relative w-full overflow-hidden bg-[#05070c] pt-24 pb-10 sm:pt-32 sm:pb-14"
    >
      {/* Full-bleed crossfading game backdrops with local cursor-area opacity lift (zero glow) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {ctaWorlds.map((w, idx) => {
          const active = idx === activeIdx;
          return (
            <img
              key={w.id}
              src={w.img}
              alt=""
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out motion-reduce:transition-none ${active ? "cta-ken-burns opacity-[0.30]" : "opacity-0"
                }`}
            />
          );
        })}

        {/* Hover opacity reveal strictly in wider cursor radius (no color glow) */}
        <img
          src={world.img}
          alt=""
          style={{
            WebkitMaskImage:
              "radial-gradient(460px circle at var(--mx) var(--my), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 38%, transparent 100%)",
            maskImage:
              "radial-gradient(460px circle at var(--mx) var(--my), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.72) 38%, transparent 100%)",
          }}
          className={`absolute inset-0 h-full w-full object-cover brightness-110 transition-opacity duration-300 ease-out motion-reduce:hidden ${isSectionHovered ? "opacity-[0.90]" : "opacity-0"
            }`}
        />

        {/* Edge vignette preserving left headline contrast while keeping spotlight bright */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/72 to-[#05070c]/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#05070c] via-transparent to-[#05070c]" />
      </div>

      {/* Open Asymmetric Gaming Launchpad */}
      <div className="relative z-10 mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Dynamic World Showcase (Zero Box Framing) */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2.5 text-[11px] font-mono font-semibold uppercase tracking-[0.22em] text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span
                  className="relative inline-flex h-2 w-2 rounded-full transition-colors duration-700"
                  style={{ backgroundColor: world.accentHex }}
                />
              </span>
              <span>Now Deploying — {world.name}</span>
            </div>

            <h2 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
              <span className="block">Launch your</span>
              <span
                key={world.id}
                style={{
                  backgroundImage: world.headlineGradient,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
                className="cta-world-enter cta-headline-shimmer inline-block pb-1"
              >
                {world.headline}
              </span>
            </h2>

            <p
              key={`${world.id}-desc`}
              className="cta-world-enter mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base"
            >
              {world.tagline}
            </p>

            {/* Clean Action Pills (Zero Heavy Neon Glow) */}
            <div className="mt-8 flex max-w-xs flex-col items-stretch gap-3.5 sm:max-w-none sm:flex-row sm:items-center">
              <Link
                to={world.href}
                style={{
                  backgroundImage: world.btnGradient,
                }}
                className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110 active:scale-[0.98] motion-reduce:transition-none"
              >
                <ButtonSheen />
                <span className="relative">{world.ctaLabel}</span>
                <ArrowRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-md transition-all duration-300 hover:border-white/30 hover:bg-white/[0.10] hover:text-white active:scale-[0.98] motion-reduce:transition-none"
              >
                Contact Sales
              </Link>
            </div>

            {/* Clean open trust icons (zero box, zero emojis) */}
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2.5 text-xs font-medium text-zinc-400">
              <span className="inline-flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>Under 60s setup</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Shield className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>17+ Tbps DDoS protection</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>24/7 engineers on call</span>
              </span>
            </div>
          </div>

          {/* Right Desktop Open Hairline World Timeline (Zero Cards, Animated Timer Beam) */}
          <div className="hidden lg:col-span-5 lg:block lg:pl-8">
            <div className="relative border-l border-white/[0.10] pl-7 space-y-6 drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)]">
              {ctaWorlds.map((w, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onMouseEnter={() => {
                      setIsPaused(true);
                      setActiveIdx(idx);
                    }}
                    onFocus={() => {
                      setIsPaused(true);
                      setActiveIdx(idx);
                    }}
                    onClick={() => setActiveIdx(idx)}
                    className="group relative block w-full cursor-pointer text-left focus-visible:text-white"
                  >
                    {/* Animated left vertical beam synchronized with cycle timing */}
                    {active && (
                      <span
                        key={`${w.id}-${isPaused ? "paused" : "run"}`}
                        aria-hidden="true"
                        style={{ backgroundColor: w.accentHex }}
                        className={`absolute -left-[29px] inset-y-0.5 w-[2px] rounded-full ${isPaused || prefersReducedMotion ? "scale-y-100" : "cta-progress-v"
                          }`}
                      />
                    )}

                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`text-lg font-bold tracking-tight transition-colors duration-300 ${active ? "text-white" : "text-zinc-400 group-hover:text-zinc-200"
                          }`}
                      >
                        {w.name}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors duration-300 ${active ? "text-sky-400" : "text-zinc-400 group-hover:text-zinc-200"
                          }`}
                      >
                        From {format(w.priceUsd)}/mo
                      </span>
                    </div>

                    <div
                      className={`mt-1 text-xs transition-colors duration-300 ${active ? "text-zinc-200" : "text-zinc-500 group-hover:text-zinc-300"
                        }`}
                    >
                      {w.spec}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile / Tablet Open Horizontal World Switcher (Zero Cards) */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/[0.08] pt-6 sm:grid-cols-4 lg:hidden">
            {ctaWorlds.map((w, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setIsPaused(true);
                    setActiveIdx(idx);
                  }}
                  className="relative cursor-pointer pt-2.5 text-left"
                >
                  {active && (
                    <span
                      key={`${w.id}-m-${isPaused ? "paused" : "run"}`}
                      aria-hidden="true"
                      style={{ backgroundColor: w.accentHex }}
                      className={`absolute inset-x-0 top-0 h-[2px] ${isPaused || prefersReducedMotion ? "scale-x-100" : "cta-progress-h"
                        }`}
                    />
                  )}
                  <div
                    className={`text-sm font-bold transition-colors ${active ? "text-white" : "text-zinc-500"
                      }`}
                  >
                    {w.name}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] tabular-nums ${active ? "text-sky-400" : "text-zinc-600"
                      }`}
                  >
                    From {format(w.priceUsd)}/mo
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
