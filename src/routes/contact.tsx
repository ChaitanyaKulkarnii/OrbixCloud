import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo, useRef } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  Search,
  MessageSquare,
  Users,
  Ticket,
  Mail,
  Server,
  CreditCard,
  UserCheck,
  AlertCircle,
  Shield,
  Layers,
  Clock,
  Check,
  Plus,
  X,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Support — ObrixCloud" },
      {
        name: "description",
        content: "Get answers in minutes, or talk to a real person. Our team looks after every ObrixCloud server, day or night.",
      },
    ],
  }),
  component: ContactPage,
});

// ── Contact Channels (4 Open Columns, No Box Cards) ───────────
const CONTACT_CHANNELS = [
  {
    id: "chat",
    title: "Live chat",
    desc: "Talk to a support agent right away from your control panel.",
    actionText: "Start chat",
    icon: MessageSquare,
  },
  {
    id: "discord",
    title: "Discord community",
    desc: "Get help from staff and other server owners in real time.",
    actionText: "Join Discord",
    href: "https://discord.gg/YH3xabRKRk",
    icon: Users,
    external: true,
  },
  {
    id: "tickets",
    title: "Support tickets",
    desc: "Send a detailed request and track every reply in one place.",
    actionText: "Open a ticket",
    icon: Ticket,
  },
  {
    id: "email",
    title: "Email",
    desc: "Write to support@obrixcloud.com for account, billing or legal questions.",
    actionText: "Send email",
    href: "mailto:support@obrixcloud.com",
    icon: Mail,
  },
];

// ── Popular Topics (6 Open Items, No Box Cards) ───────────────
const POPULAR_TOPICS = [
  {
    id: "server-setup",
    title: "Server setup",
    desc: "Starting, restarting and configuring your server for the first time.",
    serviceVal: "Minecraft Hosting",
    icon: Server,
  },
  {
    id: "billing",
    title: "Billing and renewals",
    desc: "Invoices, payment methods, upgrades and renewal dates.",
    serviceVal: "Billing & Renewals",
    icon: CreditCard,
  },
  {
    id: "account",
    title: "Account and login",
    desc: "Password resets, two-step verification and access for your team.",
    serviceVal: "Account & Security",
    icon: UserCheck,
  },
  {
    id: "lag",
    title: "Lag and crashes",
    desc: "Fix slow performance, sudden shutdowns and out-of-memory errors.",
    serviceVal: "Performance & Lag",
    icon: AlertCircle,
  },
  {
    id: "ddos",
    title: "DDoS and network",
    desc: "Attack mitigation, connection issues and IP address questions.",
    serviceVal: "VPS Hosting",
    icon: Shield,
  },
  {
    id: "plugins",
    title: "Plugins and mods",
    desc: "Installing, updating and troubleshooting plugins and modpacks.",
    serviceVal: "Minecraft Hosting",
    icon: Layers,
  },
];

// ── Quick Answers FAQ (Clean Open Accordion) ──────────────────
const FAQ_ITEMS = [
  {
    id: "ready",
    q: "How quickly will my server be ready?",
    a: "Most servers are deployed in under 60 seconds, automatically, as soon as your payment is confirmed.",
  },
  {
    id: "upgrade",
    q: "Can I upgrade my plan later?",
    a: "Yes. Upgrades take effect straight away from your control panel, and the price difference is prorated based on your remaining billing cycle.",
  },
  {
    id: "lagging",
    q: "My server is lagging. What should I check?",
    a: "Open the resource graphs in your control panel. High CPU or memory usage usually points to too many players, heavy plugins or a plan that is too small. Our team can review it with you in live chat.",
  },
  {
    id: "ddos",
    q: "Do you protect servers from DDoS attacks?",
    a: "Yes. Our mitigation filters attacks of up to 17Tbps+, so your server can stay online during the most intense attacks.",
  },
  {
    id: "refund",
    q: "How do I request a refund?",
    a: "Read our Refund Policy for eligibility, then send a request from the Billing section of your control panel.",
  },
];

export function ContactPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0); // First open by default like PDF
  const [liveChatOpen, setLiveChatOpen] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "Minecraft Hosting",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const messageFormRef = useRef<HTMLDivElement | null>(null);

  // Filter FAQ items by search query
  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) return FAQ_ITEMS;
    const q = searchQuery.toLowerCase();
    return FAQ_ITEMS.filter(
      (item) => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const scrollToMessageForm = (servicePreselect?: string) => {
    if (servicePreselect) {
      setFormState((prev) => ({ ...prev, service: servicePreselect }));
    }
    if (messageFormRef.current) {
      messageFormRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleChannelAction = (channel: (typeof CONTACT_CHANNELS)[0]) => {
    if (channel.id === "chat") {
      setLiveChatOpen(true);
    } else if (channel.id === "tickets") {
      scrollToMessageForm();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.email || !formState.message) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-black text-foreground font-ibm-plex selection:bg-[#3B82F6]/30 selection:text-white">
      <Navbar />

      {/* ── 1. HERO SECTION (PDF PAGE 1) ─────────────────────────── */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Heading, Subtitle, Search, Live status */}
            <div className="lg:col-span-7 space-y-6">
              <span className="block text-xs font-semibold uppercase tracking-widest text-[#3B82F6]">
                SUPPORT
              </span>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl font-space-grotesk leading-[1.06]">
                How can we help <br />
                you today?
              </h1>

              <p className="max-w-lg text-base text-zinc-400 font-ibm-plex leading-relaxed">
                Get answers in minutes, or talk to a real person. Our team looks after every ObrixCloud server, day or night.
              </p>

              {/* Search Bar - Minimal Borderless Style (Matching PDF) */}
              <div className="pt-2 max-w-md">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-500 mb-2">
                  SEARCH HELP ARTICLES
                </label>
                <div className="relative flex items-center border-b border-zinc-800 pb-2 focus-within:border-[#3B82F6] transition">
                  <Search className="h-4 w-4 text-zinc-400 mr-2.5 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. server not starting"
                    className="w-full bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-zinc-500 hover:text-white"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Live Status Indicator */}
              <div className="pt-2 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-xs text-zinc-400">
                  All systems operational ·{" "}
                  <button
                    type="button"
                    onClick={() => {
                      alert("All ObrixCloud nodes (India, Singapore, Germany, USA) and BGP network uplinks are fully operational.");
                    }}
                    className="text-[#3B82F6] hover:underline cursor-pointer"
                  >
                    Live status
                  </button>
                </span>
              </div>
            </div>

            {/* Right Column: Key Response Metrics (Divider Lines, No Box) */}
            <div className="lg:col-span-5 lg:pl-8">
              <div className="divide-y divide-zinc-900 border-t border-b border-zinc-900">
                {/* Metric 1 */}
                <div className="py-6">
                  <div className="text-4xl font-bold tracking-tight text-[#3B82F6] font-space-grotesk">
                    &lt;15 min
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">
                    Average first response
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="py-6">
                  <div className="text-4xl font-bold tracking-tight text-white font-space-grotesk">
                    24/7
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">
                    Live support, day or night
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="py-6">
                  <div className="text-4xl font-bold tracking-tight text-white font-space-grotesk">
                    98%
                  </div>
                  <div className="mt-1 text-sm text-zinc-400">
                    Tickets solved on first reply
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. CONTACT US: CHOOSE HOW YOU WANT TO REACH US (PDF PAGE 1) ─ */}
      <section className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-20 border-t border-zinc-900">
        <div className="mb-12">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-2">
            CONTACT US
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-space-grotesk">
            Choose how you want to reach us
          </h2>
        </div>

        {/* 4 Open Columns: No Boxes, No Card Backgrounds */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_CHANNELS.map((ch) => {
            const Icon = ch.icon;

            const content = (
              <div className="flex flex-col justify-between h-full space-y-4">
                <div>
                  <Icon className="h-6 w-6 text-[#3B82F6] stroke-[1.75]" />
                  <h3 className="mt-4 text-lg font-bold text-white tracking-tight font-space-grotesk">
                    {ch.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 leading-relaxed font-ibm-plex">
                    {ch.desc}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-sm font-semibold text-[#3B82F6] hover:underline transition">
                    {ch.actionText}
                  </span>
                </div>
              </div>
            );

            if (ch.href) {
              return (
                <a
                  key={ch.id}
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noopener noreferrer" : undefined}
                  className="block cursor-pointer focus:outline-none"
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleChannelAction(ch)}
                className="block text-left cursor-pointer focus:outline-none"
              >
                {content}
              </button>
            );
          })}
        </div>
      </section>

      {/* ── 3. POPULAR TOPICS: WHAT DO YOU NEED HELP WITH? (PDF PAGES 1 & 2) ─ */}
      <section className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-20 border-t border-zinc-900">
        <div className="mb-12">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-2">
            POPULAR TOPICS
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-space-grotesk">
            What do you need help with?
          </h2>
        </div>

        {/* 6 Open Items: No Boxes, Pure Typography + Icon Grid */}
        <div className="grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_TOPICS.map((topic) => {
            const Icon = topic.icon;

            return (
              <div
                key={topic.id}
                onClick={() => scrollToMessageForm(topic.serviceVal)}
                className="group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5 text-[#3B82F6] stroke-[1.75] shrink-0" />
                  <h3 className="text-base font-bold text-white tracking-tight font-space-grotesk group-hover:text-[#3B82F6] transition">
                    {topic.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-zinc-400 font-ibm-plex leading-relaxed">
                  {topic.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 4. FREQUENTLY ASKED: QUICK ANSWERS (PDF PAGE 2) ──────── */}
      <section className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-20 border-t border-zinc-900">
        <div className="mb-8">
          <span className="block text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-2">
            FREQUENTLY ASKED
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-space-grotesk">
            Quick answers
          </h2>
        </div>

        {/* Clean Open Accordion with Minimal Divider Lines */}
        <div className="divide-y divide-zinc-900 border-t border-b border-zinc-900">
          {filteredFaqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;

            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left gap-4 focus:outline-none cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-semibold text-white group-hover:text-[#3B82F6] transition font-space-grotesk">
                    {item.q}
                  </span>
                  <span className="text-zinc-500 group-hover:text-white transition text-lg font-light shrink-0">
                    {isOpen ? (
                      <span className="text-[#3B82F6] text-xl font-normal">×</span>
                    ) : (
                      <span className="text-zinc-500 text-xl font-normal">+</span>
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-3 pr-8">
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

      {/* ── 5. STILL STUCK? SEND US A MESSAGE (PDF PAGES 2 & 3) ──── */}
      <section
        ref={messageFormRef}
        id="message-form"
        className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 py-16 md:py-24 border-t border-zinc-900"
      >
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading and Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-widest text-[#3B82F6] mb-2">
                STILL STUCK?
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl font-space-grotesk">
                Send us a message
              </h2>
            </div>

            <p className="text-sm text-zinc-400 font-ibm-plex leading-relaxed">
              Tell us what is happening and which server it affects. The more detail you give, the faster we can fix it.
            </p>

            <div className="space-y-3 pt-4">
              <div className="flex items-center gap-3 text-sm text-zinc-300 font-ibm-plex">
                <Clock className="h-4 w-4 text-[#3B82F6]" />
                <span>Average reply under 15 minutes</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300 font-ibm-plex">
                <Shield className="h-4 w-4 text-[#3B82F6]" />
                <span>Your details stay private</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Open Form (NO Box Card Container) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="py-8 space-y-4">
                <div className="flex items-center gap-3 text-emerald-400">
                  <Check className="h-6 w-6" />
                  <h3 className="text-xl font-bold font-space-grotesk">
                    Message Dispatched
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 font-ibm-plex leading-relaxed">
                  Ticket <span className="font-mono text-[#3B82F6]">#OBX-8492</span> has been created. A support engineer has been assigned and will reply to <span className="text-white font-medium">{formState.email}</span> within 15 minutes.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({
                      name: "",
                      email: "",
                      service: "Minecraft Hosting",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#3B82F6] hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* NAME */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      NAME
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full border-b border-zinc-800 bg-transparent py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#3B82F6] transition"
                    />
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      EMAIL
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full border-b border-zinc-800 bg-transparent py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#3B82F6] transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* SERVICE */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      SERVICE
                    </label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full border-b border-zinc-800 bg-black py-2 text-sm text-white outline-none focus:border-[#3B82F6] transition cursor-pointer"
                    >
                      <option value="Minecraft Hosting">Minecraft Hosting</option>
                      <option value="VPS Hosting">VPS Hosting</option>
                      <option value="Windows RDP">Windows RDP</option>
                      <option value="Discord Bots">Discord Bots</option>
                      <option value="Web Hosting">Web Hosting</option>
                      <option value="Free Hosting">Free Hosting</option>
                      <option value="Billing & Renewals">Billing & Renewals</option>
                      <option value="Account & Security">Account & Security</option>
                      <option value="Performance & Lag">Performance & Lag</option>
                      <option value="Other Hosting">Other Hosting / General</option>
                    </select>
                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                      SUBJECT
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="Short summary"
                      className="w-full border-b border-zinc-800 bg-transparent py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#3B82F6] transition"
                    />
                  </div>
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    MESSAGE
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="What happened, and what did you already try?"
                    className="w-full border-b border-zinc-800 bg-transparent py-2 text-sm text-white placeholder-zinc-600 outline-none focus:border-[#3B82F6] transition resize-y"
                  />
                </div>

                {/* SUBMIT BUTTON - Clean Pill Button (Matching PDF Page 3) */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#3B82F6] px-7 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#2563EB] transition active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── 6. PREFER TO TALK RIGHT NOW? (PDF PAGE 3) ─────────────── */}
      <section className="relative mx-auto max-w-4xl px-6 sm:px-8 py-20 md:py-28 text-center border-t border-zinc-900">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-space-grotesk">
          Prefer to talk right now?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 font-ibm-plex">
          Our team is online around the clock.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => setLiveChatOpen(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#3B82F6] px-7 py-3 text-sm font-semibold text-white shadow-lg hover:bg-[#2563EB] transition cursor-pointer"
          >
            <span>Start live chat</span>
          </button>

          <a
            href="https://discord.gg/YH3xabRKRk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-transparent px-7 py-3 text-sm font-semibold text-white hover:border-zinc-600 hover:bg-zinc-900/40 transition cursor-pointer"
          >
            <span>Join Discord</span>
          </a>
        </div>
      </section>

      {/* ── LIVE CHAT MODAL OVERLAY ──────────────────────────────── */}
      {liveChatOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-2xl border border-zinc-800 bg-[#070b14] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setLiveChatOpen(false)}
              className="absolute right-4 top-4 text-zinc-400 hover:text-white transition"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#3B82F6]/20 text-[#3B82F6]">
                <MessageSquare className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[#070b14]" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white font-space-grotesk">ObrixCloud Live Desk</h4>
                <p className="text-[11px] text-emerald-400">3 Operators Online · &lt;2m response</p>
              </div>
            </div>

            <div className="my-5 rounded-xl border border-zinc-800 bg-black/60 p-4 text-xs text-zinc-300 space-y-2 leading-relaxed">
              <p>
                Our live technician team operates 24/7 across Discord and direct ticket queues.
              </p>
              <p className="text-zinc-400">
                You can start an immediate session in our Discord portal or submit a web ticket below.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="https://discord.gg/YH3xabRKRk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#3B82F6] py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-[#2563EB] transition"
              >
                <Users className="h-4 w-4" />
                <span>Open Discord Live Session</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setLiveChatOpen(false);
                  scrollToMessageForm();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-zinc-800 bg-transparent py-3 text-xs font-bold uppercase tracking-wider text-zinc-300 hover:bg-zinc-900 hover:text-white transition cursor-pointer"
              >
                <span>Continue with Web Form</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
