import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo-new.png";
import {
  Pickaxe,
  Car,
  Heart,
  Shield,
  Globe,
  Box,
  Gamepad2,
  Server,
  Monitor,
  Bot,
  Wrench,
  Activity,
  HelpCircle,
  Ticket,
  Mail,
  Info,
  BookOpen,
  Handshake,
  Network,
  FileText,
  Lock,
  RefreshCw,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14c2.64-27.38-4.51-51.11-18.91-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,45.92,53.88,53,48.8,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,45.92,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/[0.08] bg-[#000000] text-foreground antialiased">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* ========================================================= */}
          {/* LEFT COLUMN: BRAND INFO                                   */}
          {/* ========================================================= */}
          <div className="lg:col-span-4 space-y-6">
            {/* Brand Logo & Name */}
            <Link to="/" className="inline-flex items-center gap-3 group">
              <img
                src={logo}
                alt="Obrix Cloud"
                className="h-9 w-9 rounded-full object-cover ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-xl font-black tracking-wider text-white font-space-grotesk group-hover:text-white/95">
                OBRIX.CLOUD
              </span>
            </Link>

            {/* Tagline / Mission Paragraph */}
            <p className="font-ibm-plex text-sm text-zinc-400 leading-relaxed max-w-sm">
              Obrix Cloud brings gamers and developers together with premium game, web, bot, and cloud hosting built for speed, reliability, and dependable support.
            </p>

            {/* Social / Action Icon Buttons */}
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href="https://discord.gg/YH3xabRKRk"
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/10 hover:text-white text-zinc-400 flex items-center justify-center transition-all duration-200"
              >
                <DiscordIcon className="h-4 w-4" />
              </a>
              <a
                href="mailto:support@obrixcloud.com"
                aria-label="Email"
                className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/10 hover:text-white text-zinc-400 flex items-center justify-center transition-all duration-200"
              >
                <Mail className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                aria-label="Client Portal"
                className="h-10 w-10 rounded-xl bg-white/[0.04] border border-white/[0.08] hover:border-[#3B82F6]/50 hover:bg-[#3B82F6]/10 hover:text-white text-zinc-400 flex items-center justify-center transition-all duration-200"
              >
                <Monitor className="h-4 w-4" />
              </Link>
            </div>

            {/* Contact Our Team */}
            <div className="pt-2">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors duration-200"
              >
                <span>Contact our team</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* ========================================================= */}
          {/* RIGHT AREA: 2-TIER LINK COLUMNS                           */}
          {/* ========================================================= */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-14">
            {/* TIER 1: GAME SERVER | SERVICES | TOOLS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
              {/* GAME SERVER */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  GAME SERVER
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/minecraft"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Pickaxe className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Minecraft</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/fivem"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Car className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>FiveM</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/palworld"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Heart className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Palworld</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/rust"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Shield className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Rust</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terraria"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Globe className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Terraria</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/hytale"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Box className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Hytale</span>
                    </Link>
                  </li>
                  <li className="pt-1">
                    <Link
                      to="/game-hosting"
                      className="group inline-flex items-center gap-2 text-[#3B82F6] hover:text-[#60A5FA] font-semibold transition-colors"
                    >
                      <Gamepad2 className="h-4 w-4 text-[#3B82F6] group-hover:text-[#60A5FA] transition-colors" />
                      <span>View All</span>
                      <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </li>
                </ul>
              </div>

              {/* SERVICES */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  SERVICES
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/vps-hosting"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Server className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>VPS Hosting</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/web-hosting"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Monitor className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Web Hosting</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/bot-hosting"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Bot className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Bot Hosting</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* TOOLS */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  TOOLS
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/contact"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Wrench className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Client Panel</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/infrastructure"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Activity className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Server Management</span>
                    </Link>
                  </li>
                  <li className="pt-1">
                    <Link
                      to="/infrastructure"
                      className="group inline-flex items-center gap-2 text-[#3B82F6] hover:text-[#60A5FA] font-semibold transition-colors"
                    >
                      <Activity className="h-4 w-4 text-[#3B82F6] group-hover:text-[#60A5FA] transition-colors" />
                      <span>View All</span>
                      <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* TIER 2: SUPPORT | COMPANY | LEGAL */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
              {/* SUPPORT */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  SUPPORT
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/faqs"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <HelpCircle className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>FAQs</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Ticket className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Create Ticket</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Mail className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Contact Us</span>
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://discord.gg/YH3xabRKRk"
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <DiscordIcon className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Discord</span>
                    </a>
                  </li>
                </ul>
              </div>

              {/* COMPANY */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  COMPANY
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/about"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Info className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>About Us</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <BookOpen className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Blogs</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Handshake className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Partnership</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/infrastructure"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Network className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Infrastructure</span>
                    </Link>
                  </li>
                </ul>
              </div>

              {/* LEGAL */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-white mb-4 sm:mb-5">
                  LEGAL
                </h4>
                <ul className="space-y-2.5 font-ibm-plex text-xs sm:text-sm">
                  <li>
                    <Link
                      to="/terms"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <FileText className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Terms of Service</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <Lock className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Privacy Policy</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/refund"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <RefreshCw className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Refund Policy</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/aup"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <AlertCircle className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>AUP</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/terms"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <ShieldCheck className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>Reseller Policy</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/sla"
                      className="group flex items-center gap-2.5 text-zinc-400 hover:text-white transition-colors"
                    >
                      <CheckCircle2 className="h-4 w-4 text-zinc-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
                      <span>SLA</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* BOTTOM COPYRIGHT BAR                                      */}
        {/* ========================================================= */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] text-center space-y-2">
          <p className="text-xs sm:text-sm text-zinc-500 font-ibm-plex">
            © {new Date().getFullYear()} Obrix Cloud. All Rights Reserved.
          </p>
          <p className="text-[11px] font-mono font-bold tracking-[0.25em] text-zinc-600 uppercase">
            BUILT FOR PERFORMANCE
          </p>
          <p className="text-[10px] text-zinc-700 font-ibm-plex pt-1">
            Website made by Gandhali Kulkarni
          </p>
        </div>
      </div>
    </footer>
  );
}
