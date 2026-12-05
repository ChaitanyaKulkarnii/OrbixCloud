import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronDown, ChevronRight, Menu, X, ArrowRight, Check,
  Server, Bot, Monitor, Gift, Globe, Box, ExternalLink,
  Users, Mail, HelpCircle, Activity, Lock, CreditCard, Scale, Award,
  FileText
} from "lucide-react";
import logo from "@/assets/logo-new.png";
import { useCurrency, type Currency } from "@/lib/currency";
import { cn } from "@/lib/utils";

interface DropdownItem {
  label: string;
  to: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  isExternal?: boolean;
  isDiscord?: boolean;
}

interface DropdownGroup {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  links: DropdownItem[];
}

const DISCORD_URL = "https://discord.gg/YH3xabRKRk";

function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 127.14 96.36" fill="currentColor">
      <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1,105.25,105.25,0,0,0,32.19-16.14c2.64-27.38-4.51-51.11-18.91-72.15ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,45.92,53.88,53,48.8,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,45.92,96.12,53,91.08,65.69,84.69,65.69Z" />
    </svg>
  );
}

const companyLinks: DropdownItem[] = [
  { label: "About Us", to: "/about", description: "Hardware & Vision", icon: Users },
  { label: "Infrastructure", to: "/infrastructure", description: "Direct Node Telemetry", icon: Activity },
  { label: "Support", to: "/contact", description: "24/7 Technical Help", icon: Mail },
  { label: "FAQs", to: "/faqs", description: "Common Questions", icon: HelpCircle },
  { label: "Discord Community", to: DISCORD_URL, description: "12,000+ Members", icon: DiscordIcon as any, isExternal: true, isDiscord: true },
];

const legalLinks: DropdownItem[] = [
  { label: "Terms of Service", to: "/terms", description: "Service Agreement", icon: FileText },
  { label: "Privacy Policy", to: "/privacy", description: "Data Safeguards", icon: Lock },
  { label: "Refund Policy", to: "/refund", description: "5-Day Tiered Policy", icon: CreditCard },
  { label: "Acceptable Use", to: "/aup", description: "Network Policy", icon: Scale },
  { label: "Service Level (SLA)", to: "/sla", description: "98.0% Uptime SLA", icon: Award },
];

const currencyMeta: Record<Currency, { symbol: string; name: string }> = {
  USD: { symbol: "$", name: "US Dollar" },
  INR: { symbol: "₹", name: "Indian Rupee" },
  EUR: { symbol: "€", name: "Euro" },
};
const currencies: Currency[] = ["USD", "INR", "EUR"];

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
      <img
        src={logo}
        alt="Obrix Cloud"
        className="h-7 w-7 sm:h-8 sm:w-8 lg:h-8.5 lg:w-8.5 rounded-md bg-black object-cover border border-zinc-800 transition group-hover:border-zinc-700"
      />
      <span className="nav-brand-text text-base sm:text-lg font-extrabold tracking-tight text-white">
        Obrix
        <span className="bg-gradient-to-tr from-[#3B82F6] to-[#38BDF8] bg-clip-text text-transparent group-hover:brightness-110 transition-all">
          Cloud
        </span>
      </span>
    </Link>
  );
}

function DropdownSurface({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "nav-dropdown-panel relative overflow-hidden rounded-2xl border border-white/[0.12] bg-[#07090f]/75 backdrop-blur-2xl backdrop-saturate-150 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.09)] origin-top animate-in fade-in zoom-in-95 slide-in-from-top-1 duration-150",
        className
      )}
    >
      {children}
    </div>
  );
}

function NavCurrencySelector({
  isOpen,
  onOpen,
  onToggle,
  onClose,
}: {
  isOpen: boolean;
  onOpen?: () => void;
  onToggle: () => void;
  onClose: () => void;
}) {
  const { currency, setCurrency, symbol } = useCurrency();
  const ref = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    onOpen?.();
  };

  const handleMouseLeave = () => {
    if (!onOpen) return;
    closeTimerRef.current = window.setTimeout(() => {
      onClose();
    }, 140);
  };

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        if (isOpen) onClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, [isOpen, onClose]);

  return (
    <div
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative"
    >
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "nav-action-btn inline-flex h-7.5 items-center gap-1.5 rounded-md border px-2.5 text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-200 cursor-pointer",
          isOpen
            ? "border-zinc-700 bg-zinc-900 text-white"
            : "border-zinc-800 bg-[#0c0d10] text-zinc-300 hover:border-zinc-700 hover:text-white"
        )}
      >
        <span className="font-bold text-white">{symbol}</span>
        <span>{currency}</span>
        <ChevronDown className={cn("h-3 w-3 opacity-60 transition-transform duration-200", isOpen && "rotate-180 opacity-100")} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full pt-2.5 z-50">
          <DropdownSurface className="w-56">
            <div className="p-2.5 space-y-1">
              {currencies.map((c) => {
                const active = currency === c;
                const info = currencyMeta[c];
                return (
                  <button
                    key={c}
                    type="button"
                    data-active={active}
                    onClick={() => {
                      setCurrency(c);
                      onClose();
                    }}
                    className="nav-dropdown-item group flex w-full items-center justify-between px-3 py-2 text-left bg-transparent border-0 transition-all duration-150 cursor-pointer tracking-normal"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "nav-dropdown-icon flex h-6 w-6 items-center justify-center text-sm font-bold transition-all duration-150",
                          active ? "text-white" : "text-zinc-400"
                        )}
                      >
                        {info.symbol}
                      </span>
                      <div>
                        <div
                          className={cn(
                            "nav-dropdown-title text-[13px] font-semibold tracking-tight leading-none transition-all duration-150",
                            active ? "text-white" : "text-zinc-200"
                          )}
                        >
                          {c}
                        </div>
                        <div className="text-[11px] font-normal text-zinc-500 group-hover:text-zinc-300 mt-1 leading-none transition-colors duration-150">
                          {info.name}
                        </div>
                      </div>
                    </div>
                    {active && <Check className="h-3.5 w-3.5 text-zinc-300 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </DropdownSurface>
        </div>
      )}
    </div>
  );
}

function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto rounded-lg border border-zinc-800 bg-[#090a0d] p-5 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.95)] animate-in zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-md text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6 pr-8">
          <img src={logo} alt="Obrix Cloud" className="h-10 w-10 rounded-md bg-black object-cover border border-zinc-800 shrink-0" />
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
              Obrix Cloud Portal
            </h3>
            <p className="text-xs text-zinc-400">Account &amp; Game Server Management</p>
          </div>
        </div>

        <div className="space-y-3">
          <a
            href="/client"
            className="flex w-full items-center justify-center gap-2 rounded-md bg-white hover:bg-zinc-200 text-black py-3 px-4 text-sm font-bold transition shadow-lg active:scale-[0.99]"
          >
            <span>Client Area (WHMCS)</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </a>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-3 rounded-md bg-[#5865F2] py-3 px-4 text-sm font-bold text-white transition hover:bg-[#4752C4] shadow-lg shadow-[#5865F2]/25"
          >
            <DiscordIcon className="h-5 w-5" />
            Continue with Discord
          </a>

          <div className="relative flex items-center justify-center py-2">
            <span className="absolute inset-x-0 h-px bg-zinc-800" />
            <span className="relative bg-[#090a0d] px-3 text-xs uppercase tracking-wider text-zinc-500 font-semibold">Instant Client Support</span>
          </div>

          <p className="text-xs text-center text-zinc-400 leading-relaxed">
            All game servers, VPS deployments, and active customer orders are synchronized through our 24/7 Discord support portal.
          </p>

          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-zinc-800 bg-[#121316] py-2.5 text-xs font-semibold text-white hover:border-zinc-700 transition"
          >
            Open Ticket on Discord <ArrowRight className="w-3.5 h-3.5 text-zinc-400" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const { currency, setCurrency, format } = useCurrency();
  const navRef = useRef<HTMLElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const hostingServices: DropdownItem[] = useMemo(
    () => [
      {
        label: "Minecraft Hosting",
        to: "/minecraft",
        description: `From ${format(38 / 86.5)}/mo • NVMe`,
        icon: Box,
      },
      {
        label: "VPS Hosting",
        to: "/vps-hosting",
        description: "Intel Platinum & AMD EPYC 7F72",
        icon: Server,
      },
      {
        label: "Windows RDP",
        to: "/rdp-hosting",
        description: "Full Admin Access",
        icon: Monitor,
      },
      {
        label: "Discord Bots",
        to: "/bot-hosting",
        description: "Node.js, Python & Java",
        icon: Bot,
      },
      {
        label: "Web Hosting",
        to: "/web-hosting",
        description: "Fast NVMe & cPanel",
        icon: Globe,
      },
      {
        label: "Free Hosting",
        to: "/free-hosting",
        description: "Risk-Free Sandbox",
        icon: Gift,
      },
    ],
    [format]
  );

  const menuGroups: DropdownGroup[] = useMemo(
    () => [
      { id: "hosting", label: "Hosting", icon: Server, links: hostingServices },
      { id: "company", label: "Company", icon: Users, links: companyLinks },
      { id: "legal", label: "Legal", icon: Scale, links: legalLinks },
    ],
    [hostingServices]
  );

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdown(null);
        setLoginModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
      if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const isActive = (p: string) => location.pathname === p;
  const closeMobile = () => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  };
  const handleMobileLink = (href: string) => {
    closeMobile();
    if (href.startsWith("http")) {
      window.open(href, "_blank");
    } else {
      navigate({ to: href });
    }
  };

  const openMenuOnHover = (id: string) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setOpenDropdown(id);
  };

  const scheduleCloseMenu = () => {
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const toggleDropdown = (id: string) => {
    if (hoverTimerRef.current) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setOpenDropdown((prev) => (prev === id ? null : id));
  };

  const renderDesktopDropdownItem = (link: DropdownItem) => {
    const active = !link.isExternal && isActive(link.to);

    const innerContent = (
      <div className="flex items-start gap-3.5 min-w-0 transition-transform duration-200 group-hover:translate-x-0.5">
        {link.icon && (
          <span
            className={cn(
              "nav-dropdown-icon mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center transition-all duration-200 group-hover:scale-105",
              active ? "text-white" : "text-zinc-400"
            )}
          >
            <link.icon className="h-5 w-5" />
          </span>
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2 tracking-normal">
            <span
              className={cn(
                "nav-dropdown-title text-sm font-semibold transition-all duration-200 whitespace-nowrap",
                active ? "text-white" : "text-zinc-200"
              )}
            >
              {link.label}
            </span>
            {link.isExternal ? (
              <ExternalLink className="h-3 w-3 text-zinc-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
            ) : (
              <ArrowRight
                className={cn(
                  "h-3.5 w-3.5 transition-all duration-200 shrink-0",
                  active
                    ? "text-zinc-300 opacity-100 translate-x-0"
                    : "text-zinc-400 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                )}
              />
            )}
          </div>
          {link.description && (
            <p
              className={cn(
                "text-xs font-normal tracking-normal mt-0.5 leading-snug whitespace-nowrap transition-colors duration-200",
                active ? "text-zinc-300" : "text-zinc-500 group-hover:text-zinc-300"
              )}
            >
              {link.description}
            </p>
          )}
        </div>
      </div>
    );

    const rowClasses =
      "nav-dropdown-item group flex items-center px-3 py-2.5 bg-transparent border-0 transition-all duration-200 tracking-normal";

    if (link.isExternal) {
      return (
        <a
          key={link.label}
          href={link.to}
          target="_blank"
          rel="noreferrer"
          data-active={false}
          onClick={() => setOpenDropdown(null)}
          className={rowClasses}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <Link
        key={link.to}
        to={link.to}
        data-active={active}
        onClick={() => setOpenDropdown(null)}
        className={rowClasses}
      >
        {innerContent}
      </Link>
    );
  };

  return (
    <>
      {/* High-volume Solid Black Navbar */}
      <nav
        ref={navRef}
        className="header-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[#050608]/95 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_12px_45px_rgba(0,0,0,0.95)]"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-15 lg:h-16">
            <Brand onClick={closeMobile} />

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
              {/* Games - Direct Link */}
              <Link
                to="/game-hosting"
                className={cn(
                  "nav-link-item px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 bg-transparent",
                  isActive("/game-hosting")
                    ? "text-white font-bold"
                    : "text-zinc-400 hover:text-white"
                )}
              >
                Games
              </Link>

              {menuGroups.map((menu) => {
                const isOpen = openDropdown === menu.id;
                const isGroupActive = menu.links.some((l) => !l.isExternal && isActive(l.to));

                return (
                  <div
                    key={menu.id}
                    className="relative"
                    onMouseEnter={() => openMenuOnHover(menu.id)}
                    onMouseLeave={scheduleCloseMenu}
                  >
                    <button
                      type="button"
                      onClick={() => toggleDropdown(menu.id)}
                      aria-expanded={isOpen}
                      className={cn(
                        "nav-link-item flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 bg-transparent border-0 outline-none cursor-pointer",
                        isOpen
                          ? "text-white font-bold"
                          : isGroupActive
                            ? "text-white font-semibold"
                            : "text-zinc-400 hover:text-white"
                      )}
                    >
                      <span>{menu.label}</span>
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 transition-transform duration-200",
                          isOpen ? "rotate-180 text-white" : "text-zinc-500 opacity-70"
                        )}
                      />
                    </button>

                    {/* Clean Minimalist Dropdown Panel with Hover Bridge */}
                    {isOpen && (
                      <div
                        className={cn(
                          "absolute top-full pt-2.5 z-50",
                          menu.id === "legal"
                            ? "right-0"
                            : "left-1/2 -translate-x-1/2"
                        )}
                      >
                        {menu.id === "hosting" && (
                          <DropdownSurface className="w-[540px] xl:w-[570px]">
                            <div className="grid grid-cols-2 divide-x divide-white/[0.06] p-4">
                              <div className="pr-3 space-y-1.5">
                                {menu.links.slice(0, 3).map(renderDesktopDropdownItem)}
                              </div>
                              <div className="pl-4 space-y-1.5">
                                {menu.links.slice(3).map(renderDesktopDropdownItem)}
                              </div>
                            </div>
                          </DropdownSurface>
                        )}

                        {menu.id === "company" && (
                          <DropdownSurface className="w-76">
                            <div className="p-3.5 space-y-1">
                              {menu.links.map(renderDesktopDropdownItem)}
                            </div>
                          </DropdownSurface>
                        )}

                        {menu.id === "legal" && (
                          <DropdownSurface className="w-76">
                            <div className="p-3.5 space-y-1">
                              {menu.links.map(renderDesktopDropdownItem)}
                            </div>
                          </DropdownSurface>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Currency Selector */}
              <div className="ml-1">
                <NavCurrencySelector
                  isOpen={openDropdown === "currency"}
                  onOpen={() => openMenuOnHover("currency")}
                  onToggle={() => toggleDropdown("currency")}
                  onClose={() => setOpenDropdown(null)}
                />
              </div>
            </div>

            {/* Desktop Right Side Buttons: Discord + Login */}
            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="nav-action-btn inline-flex h-7.5 items-center gap-1.5 rounded-md border border-zinc-800 bg-[#111215] px-3 text-xs font-semibold text-zinc-300 hover:border-zinc-700 hover:text-white transition-all duration-200 uppercase tracking-[0.08em]"
              >
                <DiscordIcon className="w-3.5 h-3.5 text-zinc-400" />
                <span>Discord</span>
              </a>

              <button
                type="button"
                onClick={() => setLoginModalOpen(true)}
                className="nav-action-btn h-7.5 px-4 rounded-md bg-white text-black text-xs uppercase tracking-[0.08em] font-extrabold hover:bg-zinc-200 transition-all duration-200 cursor-pointer"
              >
                Login
              </button>
            </div>

            {/* Mobile Header Controls: Currency Selector + Hamburger Button */}
            <div className="flex items-center gap-2 lg:hidden">
              <NavCurrencySelector
                isOpen={openDropdown === "mobile-currency"}
                onToggle={() => setOpenDropdown((prev) => (prev === "mobile-currency" ? null : "mobile-currency"))}
                onClose={() => setOpenDropdown(null)}
              />

              <button
                type="button"
                onClick={() => {
                  setOpenDropdown(null);
                  setMobileMenuOpen((v) => !v);
                }}
                className={cn(
                  "flex items-center justify-center h-8 w-8 rounded-md border transition-all duration-200 active:scale-95",
                  mobileMenuOpen
                    ? "bg-white text-black border-white shadow-sm"
                    : "border-zinc-800 bg-[#0c0d10] text-zinc-300 hover:text-white hover:border-zinc-700"
                )}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-4.5 h-4.5 text-black" /> : <Menu className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer to give proper height below fixed navbar */}
      <div className="h-14 sm:h-15 lg:h-16" aria-hidden />

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] bg-[#050608] flex flex-col h-[100dvh] overscroll-contain animate-in fade-in duration-150">
          {/* Mobile Drawer Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 h-14 sm:h-15 border-b border-white/[0.08] shrink-0 bg-[#050608]">
            <Brand onClick={closeMobile} />
            <button
              type="button"
              onClick={closeMobile}
              className="flex items-center justify-center h-8.5 w-8.5 rounded-md border border-zinc-800 bg-[#0c0d10] text-zinc-300 hover:text-white active:scale-95 transition-all"
              aria-label="Close menu"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Mobile Drawer Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-3.5 overscroll-contain">
            {/* Quick Currency Selector Segmented Switch */}
            <div className="rounded-lg border border-zinc-800/90 bg-[#090a0d] p-3 shadow-inner">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  Select Currency
                </span>
                <span className="text-[11px] font-mono text-[#60A5FA]">
                  Active: {currencyMeta[currency].symbol} {currency}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {currencies.map((c) => {
                  const active = currency === c;
                  return (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCurrency(c)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-md border text-xs font-bold transition-all active:scale-95",
                        active
                          ? "bg-[#3B82F6] border-[#3B82F6] text-white shadow-sm"
                          : "bg-[#111215] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700"
                      )}
                    >
                      <span className={active ? "font-extrabold text-white" : "text-[#60A5FA]"}>
                        {currencyMeta[c].symbol}
                      </span>
                      <span>{c}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct Game Hosting Hub Link */}
            <button
              type="button"
              onClick={() => handleMobileLink("/game-hosting")}
              className={cn(
                "w-full rounded-lg border p-3.5 flex items-center justify-between transition-all text-left group",
                isActive("/game-hosting")
                  ? "bg-[#3B82F6]/15 border-[#3B82F6]/40 text-white"
                  : "bg-[#090a0d] border-zinc-800/90 hover:border-zinc-700 active:bg-white/[0.04]"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#121316] border border-zinc-800 text-[#60A5FA] group-hover:text-white group-hover:border-[#3B82F6]/40">
                  <Box className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white">All Game Servers</span>
                    <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-[#3B82F6]/20 text-[#60A5FA] border border-[#3B82F6]/30 uppercase tracking-wider">
                      Browse
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 truncate">
                    Minecraft, Palworld, Rust, ARK &amp; more
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
            </button>

            {/* Accordion Categories */}
            {menuGroups.map((cat) => {
              const isOpen = openDropdown === cat.id;
              const hasActiveChild = cat.links.some((l) => !l.isExternal && isActive(l.to));

              return (
                <div
                  key={cat.id}
                  className={cn(
                    "rounded-lg border overflow-hidden transition-all duration-200",
                    isOpen
                      ? "border-[#3B82F6]/35 bg-[#090a0d]"
                      : hasActiveChild
                        ? "border-zinc-700/80 bg-[#090a0d]"
                        : "border-zinc-800/90 bg-[#090a0d]"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : cat.id)}
                    className="w-full p-3.5 flex items-center justify-between active:bg-white/[0.04] transition-colors text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      {cat.icon && <cat.icon className={cn("w-4 h-4", isOpen ? "text-[#60A5FA]" : "text-zinc-400")} />}
                      <span className="text-sm font-bold text-white tracking-tight">
                        {cat.label}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-400">
                        {cat.links.length}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 text-zinc-500 transition-transform duration-200",
                        isOpen && "rotate-180 text-[#60A5FA]"
                      )}
                    />
                  </button>

                  <div
                    className={cn(
                      "overflow-hidden transition-all duration-250 ease-in-out",
                      isOpen ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
                    )}
                  >
                    <div className="px-2 pb-2.5 pt-0.5 space-y-1 border-t border-zinc-800/60">
                      {cat.links.map((link) => {
                        const active = !link.isExternal && isActive(link.to);

                        if (link.isExternal) {
                          return (
                            <a
                              key={link.label}
                              href={link.to}
                              target="_blank"
                              rel="noreferrer"
                              onClick={closeMobile}
                              className="group flex items-center justify-between rounded-md p-2.5 text-sm transition-all text-zinc-300 hover:bg-white/[0.05] hover:text-white active:bg-white/[0.08]"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                {link.icon && (
                                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#121316] border border-zinc-800 text-[#818cf8] group-hover:bg-[#5865F2]/20 group-hover:border-[#5865F2]/40 transition-all shadow-sm">
                                    <link.icon className="h-5 w-5" />
                                  </span>
                                )}
                                <div className="min-w-0">
                                  <div className="font-bold text-sm text-zinc-100 group-hover:text-white flex items-center gap-2">
                                    <span>{link.label}</span>
                                  </div>
                                  {link.description && (
                                    <p className="text-xs text-zinc-400 group-hover:text-zinc-300 mt-0.5 truncate">
                                      {link.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
                            </a>
                          );
                        }

                        return (
                          <button
                            key={link.label}
                            type="button"
                            onClick={() => handleMobileLink(link.to)}
                            className={cn(
                              "flex items-center justify-between w-full text-left p-2.5 text-sm transition-all rounded-md group active:scale-[0.99]",
                              active
                                ? "bg-[#3B82F6]/12 text-white border border-[#3B82F6]/30"
                                : "text-zinc-300 hover:bg-white/[0.04] hover:text-white border border-transparent"
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {link.icon && (
                                <span
                                  className={cn(
                                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-all shadow-sm",
                                    active
                                      ? "bg-[#3B82F6]/20 border-[#3B82F6]/40 text-[#60A5FA]"
                                      : "bg-[#121316] border-zinc-800 text-[#60A5FA] group-hover:bg-[#1a1c22]"
                                  )}
                                >
                                  <link.icon className="h-5 w-5" />
                                </span>
                              )}
                              <div className="min-w-0">
                                <div className="font-bold text-sm text-zinc-100 group-hover:text-white flex items-center gap-2">
                                  <span>{link.label}</span>
                                </div>
                                {link.description && (
                                  <p className="text-xs text-zinc-400 group-hover:text-zinc-300 mt-0.5 truncate">
                                    {link.description}
                                  </p>
                                )}
                              </div>
                            </div>
                            {active ? (
                              <span className="w-1.5 h-4 rounded-full bg-white ml-2 shrink-0" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-300 group-hover:translate-x-0.5 transition-all ml-2 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Drawer Bottom Actions */}
          <div className="border-t border-white/[0.08] p-4 sm:p-5 shrink-0 space-y-2 bg-[#050608] pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-md bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#5865F2]/25 active:scale-[0.98] transition-all"
              >
                <DiscordIcon className="w-4 h-4 shrink-0" />
                <span>Discord</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  setLoginModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-md bg-white hover:bg-zinc-200 text-black font-extrabold text-xs uppercase tracking-wider active:scale-[0.98] transition-all"
              >
                <span>Client Login</span>
              </button>
            </div>
            <p className="text-center text-[10px] text-zinc-500 font-mono">
              24/7 Dedicated Support • Automated Instant Setup
            </p>
          </div>
        </div>
      )}

      {/* Login / Portal Dialog */}
      <LoginModal open={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}
