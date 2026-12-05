import { useState, useMemo, useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Search,
  Plus,
  Minus,
  X,
  Server,
  CreditCard,
  Zap,
  Shield,
  HelpCircle,
  ArrowRight,
  MessageSquare,
  Ticket,
} from "lucide-react";
import contactElementalBg from "@/assets/textures/contact-elemental-bg.jpg";

interface FaqItem {
  id: string;
  q: string;
  a: string;
}

interface FaqCategory {
  id: string;
  num: string;
  name: string;
  icon: typeof Server;
  items: FaqItem[];
}

const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "servers",
    num: "01",
    name: "Servers",
    icon: Server,
    items: [
      {
        id: "server-ready",
        q: "How quickly will my server be ready?",
        a: "Most servers are deployed in under 60 seconds, automatically, as soon as your payment is confirmed. Login credentials, IP details, and control panel access instructions are dispatched instantly to your registered email address.",
      },
      {
        id: "supported-games",
        q: "Which games do you support?",
        a: "We host Minecraft (Paper, Spigot, Purpur, Forge, Fabric, BungeeCord, Bedrock), Palworld, Counter-Strike 2, Rust, FiveM (GTA V RP), ARK: Survival Evolved, Terraria, Valheim, and Hytale, alongside dedicated Linux VPS, Windows RDP, Discord bot hosting, and high-speed web hosting.",
      },
      {
        id: "upgrade-plan",
        q: "Can I upgrade my plan later?",
        a: "Yes. Upgrades take effect straight away from your control panel, and the price difference is automatically prorated based on your remaining billing cycle. All your files, world saves, databases, and IP allocations remain 100% intact.",
      },
      {
        id: "move-location",
        q: "Can I move my server to another location?",
        a: "Yes, from the control panel. Moving a server requires a brief 1-2 minute scheduled restart, and all your data is copied securely across our private high-speed backbone before the switch. You can switch between India (Mumbai), Singapore, Germany (Frankfurt), and USA (San Jose).",
      },
      {
        id: "plugins-mods",
        q: "Can I install plugins and mods?",
        a: "Yes, for all supported games. You can install custom modpacks and plugins via our built-in 1-click installer or upload any custom JARs and mods via SFTP/FTP. You are responsible for keeping plugins and mods within our Terms of Service.",
      },
    ],
  },
  {
    id: "billing",
    num: "02",
    name: "Billing",
    icon: CreditCard,
    items: [
      {
        id: "payment-methods",
        q: "What payment methods do you accept?",
        a: "We accept UPI (Google Pay, PhonePe, Paytm, BHIM), debit and credit cards (RuPay, Visa, Mastercard), Net Banking across 50+ Indian banks, as well as international cards, Stripe, and PayPal for global customers. You can manage saved payment methods in the Billing section of your control panel.",
      },
      {
        id: "taxes-included",
        q: "Are prices shown with taxes included?",
        a: "Prices are shown in Indian Rupees (INR) or your chosen currency (USD, EUR) and include all applicable taxes and provisioning fees unless stated otherwise at final checkout. There are never any surprise setup or cancellation fees.",
      },
      {
        id: "auto-renew",
        q: "Will my plan renew automatically?",
        a: "Yes, plans renew on the billing cycle you selected (Monthly, Quarterly, Semi-Annually, or Annually) until you choose to cancel. You can toggle auto-renewal on or off at any time from your control panel.",
      },
      {
        id: "request-refund",
        q: "How do I request a refund?",
        a: "Check our Refund Policy for eligibility, then submit a request from the Billing section of your control panel within 48 hours of purchase. Our finance team reviews and processes eligible refunds within 3 to 5 business days.",
      },
      {
        id: "failed-payment",
        q: "What happens if a payment fails?",
        a: "We will automatically retry the payment and email you a notice. If it is still unpaid after a 3-day grace period, the server may be temporarily suspended with your data safely preserved for 7 days before decommissioning.",
      },
    ],
  },
  {
    id: "performance",
    num: "03",
    name: "Performance and network",
    icon: Zap,
    items: [
      {
        id: "ddos-protect",
        q: "Do you protect servers from DDoS attacks?",
        a: "Yes. Our mitigation is capable of filtering attacks of up to 17Tbps+, so your server can stay online and ping remains stable even during the most intense volumetric Layer 3, 4, and 7 attacks.",
      },
      {
        id: "uptime-guarantee",
        q: "What uptime do you guarantee?",
        a: "Our target is 99.9% uptime, backed by Tier 3+ data centres with redundant N+1 power, cooling, and multihomed 10G/20G fiber network links. Service credits are described in our Service Level Agreement (SLA).",
      },
      {
        id: "server-lag",
        q: "My server is lagging. What should I check?",
        a: "Open the resource graphs in your control panel. High CPU or memory usage usually points to too many players, heavy plugins, or a plan that is too small for your workload. Our team can review it with you in live chat.",
      },
      {
        id: "wont-start",
        q: "My server won't start. What now?",
        a: "Read the last 15-20 lines of the console for an error trace, then try a restart. If it still will not start, send the error text to our 24/7 support team and we will debug it with you.",
      },
      {
        id: "hardware-specs",
        q: "What hardware do you use?",
        a: "Enterprise AMD Ryzen™ 9 9950X (5.7 GHz boost), AMD EPYC™ 7F72, and Intel Xeon Platinum processors, paired with ultra-fast NVMe PCIe Gen4/Gen5 SSD storage arrays and DDR5 ECC RAM.",
      },
    ],
  },
  {
    id: "account",
    num: "04",
    name: "Account and security",
    icon: Shield,
    items: [
      {
        id: "reset-password",
        q: "How do I reset my password?",
        a: "Choose 'Forgot password' on the login page and follow the secure link we email you. The password reset link remains valid for 15 minutes.",
      },
      {
        id: "team-members",
        q: "Can I add team members to my account?",
        a: "Yes. Invite team members from your account settings and choose granular access permissions (console, files, backups, billing) for each person so your team can collaborate safely.",
      },
      {
        id: "two-step",
        q: "Is two-step verification available?",
        a: "Yes. Turn it on in your account security settings via any TOTP authenticator (Google Authenticator, Authy, 1Password). We strongly recommend it for every account with server management or billing access.",
      },
      {
        id: "data-protect",
        q: "How is my data protected?",
        a: "We encrypt data in transit with TLS 1.3 AES-256, strictly isolate customer containers, enforce RBAC staff controls, and review our systems regularly. For details on what we collect and why, read our Privacy Policy.",
      },
      {
        id: "delete-account",
        q: "Can I delete my account?",
        a: "Yes. Cancel your active servers first, then request account deletion from your account settings. Your personal data is permanently removed after a 14-day grace window, unless statutory law requires retention.",
      },
    ],
  },
];

export default function FaqsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  // Track open state for items (default open first item in first category)
  const [openItems, setOpenItems] = useState<{ [id: string]: boolean }>({
    "server-ready": true,
  });
  const [activeCategory, setActiveCategory] = useState<string>("servers");

  const categoryRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const toggleItem = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Filter items based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_CATEGORIES;
    const q = searchQuery.toLowerCase().trim();

    return FAQ_CATEGORIES.map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  // When search query is entered, auto-open all matched items
  useEffect(() => {
    if (searchQuery.trim()) {
      const newOpen: { [id: string]: boolean } = {};
      filteredCategories.forEach((cat) => {
        cat.items.forEach((item) => {
          newOpen[item.id] = true;
        });
      });
      setOpenItems(newOpen);
    }
  }, [searchQuery, filteredCategories]);

  // Update active category on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const cat of FAQ_CATEGORIES) {
        const el = categoryRefs.current[cat.id];
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveCategory(cat.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToCategory = (catId: string) => {
    setActiveCategory(catId);
    const el = categoryRefs.current[catId];
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const totalQuestions = useMemo(() => {
    return FAQ_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0);
  }, []);

  const matchedCount = useMemo(() => {
    return filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  }, [filteredCategories]);

  return (
    <div className="min-h-screen bg-[#050811] text-foreground font-ibm-plex selection:bg-[#3B82F6]/30 selection:text-white">
      <Navbar />

      {/* ── 1. HERO SECTION ────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-white/[0.08] pt-14 pb-16 md:pt-20 md:pb-22">
        {/* Ambient Glow & Texture */}
        <div className="pointer-events-none absolute inset-0 z-0">
          <img
            src={contactElementalBg}
            alt=""
            className="h-full w-full object-cover object-center opacity-15 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/60 via-[#050811]/90 to-[#050811]" />
        </div>

        <div className="pointer-events-none absolute top-1/4 left-1/3 h-[450px] w-[450px] rounded-full bg-[#3B82F6]/10 blur-[130px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            {/* Title & Subtitle */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#60A5FA]">
                  FAQ
                </span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl font-space-grotesk leading-[1.08]">
                Frequently asked <br className="hidden sm:inline" />
                questions
              </h1>

              <p className="max-w-xl text-base text-zinc-300 leading-relaxed font-ibm-plex">
                Quick answers about servers, billing, performance and your account. Can't find what you need? Our support team is one click away.
              </p>
            </div>

            {/* Search Input Bar (Top Right matching mockup) */}
            <div className="lg:col-span-5 lg:pl-4">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-4 w-4 text-zinc-400 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions, e.g. lag or refund"
                  className="w-full rounded-xl border border-white/15 bg-[#070b14]/90 pl-11 pr-10 py-3.5 text-sm text-white placeholder-zinc-500 shadow-[0_4px_20px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all focus:border-[#3B82F6] focus:outline-none focus:ring-1 focus:ring-[#3B82F6]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3.5 text-zinc-400 hover:text-white transition"
                    aria-label="Clear search"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <div className="mt-2 text-xs text-zinc-400 flex items-center justify-between">
                  <span>Found {matchedCount} matching {matchedCount === 1 ? "question" : "questions"}</span>
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-[#60A5FA] hover:underline"
                  >
                    Show all {totalQuestions}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. MAIN TWO-COLUMN SECTION (STICKY SIDEBAR + FAQ CONTENT) ─ */}
      <section className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Mobile / Tablet Horizontal Category Pill Tabs */}
        <div className="mb-8 block lg:hidden overflow-x-auto pb-2 scrollbar-none">
          <div className="flex gap-2">
            {FAQ_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => scrollToCategory(cat.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? "bg-[#3B82F6] text-white shadow-[0_4px_15px_rgba(59,130,246,0.35)]"
                      : "border border-white/10 bg-[#070b14]/80 text-zinc-400 hover:text-white hover:border-white/20"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className={`text-[10px] font-mono ${isActive ? "text-white/80" : "text-zinc-500"}`}>
                    0{cat.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Sticky Category Navigation Sidebar */}
          <aside className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-28 space-y-2 rounded-2xl border border-white/10 bg-[#070b14]/70 p-4 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
              <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                Categories
              </div>

              {FAQ_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => scrollToCategory(cat.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition cursor-pointer ${
                      isActive
                        ? "bg-[#0c1322] text-white border border-[#3B82F6]/40 shadow-[0_4px_20px_rgba(59,130,246,0.15)]"
                        : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs ${isActive ? "text-[#60A5FA] font-bold" : "text-zinc-500"}`}>
                        {cat.num}
                      </span>
                      <span className="font-space-grotesk tracking-tight">{cat.name}</span>
                    </div>

                    <span className={`font-mono text-xs ${isActive ? "text-[#60A5FA]" : "text-zinc-500"}`}>
                      0{cat.items.length}
                    </span>
                  </button>
                );
              })}

              {/* Need direct assistance callout inside sidebar */}
              <div className="mt-6 pt-4 border-t border-white/10 px-3">
                <p className="text-xs text-zinc-400">Can't find an answer?</p>
                <Link
                  to="/contact"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] hover:text-[#93c5fd] transition"
                >
                  <span>Contact our support desk</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column: FAQ Accordion Sections */}
          <main className="lg:col-span-8 space-y-16">
            {filteredCategories.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-[#070b14]/60 p-12 text-center backdrop-blur-md">
                <HelpCircle className="mx-auto h-10 w-10 text-zinc-500 mb-3" />
                <h3 className="text-lg font-bold text-white font-space-grotesk">
                  No matching questions found
                </h3>
                <p className="mt-1.5 text-sm text-zinc-400 max-w-md mx-auto">
                  We couldn't find any questions matching <span className="text-[#60A5FA]">"{searchQuery}"</span>. Try searching with another term or talk directly to our team.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition cursor-pointer"
                  >
                    Clear Search
                  </button>
                  <Link
                    to="/contact"
                    className="rounded-xl bg-[#3B82F6] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_4px_15px_rgba(59,130,246,0.3)] hover:bg-[#2563EB] transition"
                  >
                    Open Support Ticket
                  </Link>
                </div>
              </div>
            ) : (
              filteredCategories.map((cat) => (
                <section
                  key={cat.id}
                  id={cat.id}
                  ref={(el) => {
                    categoryRefs.current[cat.id] = el;
                  }}
                  className="scroll-mt-28"
                >
                  {/* Category Section Header with Number (e.g. "01 Servers") */}
                  <div className="flex items-baseline gap-3 border-b border-white/10 pb-4 mb-2">
                    <span className="font-mono text-sm font-bold text-[#60A5FA] tracking-wider">
                      {cat.num}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white font-space-grotesk">
                      {cat.name}
                    </h2>
                  </div>

                  {/* Accordion List */}
                  <div className="divide-y divide-white/10">
                    {cat.items.map((item) => {
                      const isOpen = !!openItems[item.id];

                      return (
                        <div key={item.id} className="py-5 transition duration-200">
                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            className="flex w-full items-center justify-between text-left gap-4 focus:outline-none group cursor-pointer"
                            aria-expanded={isOpen}
                          >
                            <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#60A5FA] transition font-space-grotesk">
                              {item.q}
                            </span>
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/15 bg-white/5 text-zinc-400 group-hover:border-[#3B82F6]/50 group-hover:text-[#60A5FA] transition">
                              {isOpen ? (
                                <Minus className="h-3.5 w-3.5" />
                              ) : (
                                <Plus className="h-3.5 w-3.5" />
                              )}
                            </span>
                          </button>

                          {isOpen && (
                            <div className="mt-3.5 pr-8">
                              <p className="text-sm text-zinc-400 font-ibm-plex leading-relaxed">
                                {item.a}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              ))
            )}
          </main>
        </div>
      </section>

      {/* ── 3. STILL HAVE A QUESTION? (PAGE 3 MATCHING CALLOUT) ──── */}
      <section className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 text-center border-t border-white/[0.08]">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-space-grotesk">
          Still have a question?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 font-ibm-plex">
          Our team replies in under 15 minutes on average, 24/7.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/contact"
            hash="message-form"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(59,130,246,0.35)] transition-all duration-300 hover:bg-[#2563EB] hover:shadow-[0_6px_25px_rgba(59,130,246,0.5)] active:translate-y-0.5 cursor-pointer"
          >
            <Ticket className="h-4 w-4" />
            <span>Open a ticket</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-[#070b14]/80 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/10 active:translate-y-0.5 cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-[#60A5FA]" />
            <span>Contact support</span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
