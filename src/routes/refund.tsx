import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalTableOfContents, useActiveSection } from "@/components/LegalTableOfContents";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  FileCheck,
  CheckCircle2,
  Ban,
  Send,
  Clock,
  Server,
  Gift,
  AlertTriangle,
  RefreshCw,
  Mail,
} from "lucide-react";

export const Route = createFileRoute("/refund")({
  head: () => ({
    meta: [
      { title: "Refund Policy — ObrixCloud" },
      {
        name: "description",
        content:
          "This policy explains when you can get your money back for an ObrixCloud plan, and how to ask for it.",
      },
    ],
  }),
  component: RefundPage,
});

const sections = [
  {
    num: "01",
    shortLabel: "Overview",
    title: "Overview",
    icon: FileCheck,
    content: (
      <p>
        We want you to be confident in your purchase. Most plans can be refunded within the window below. This policy works alongside our Terms of Service.
      </p>
    ),
  },
  {
    num: "02",
    shortLabel: "Eligibility",
    title: "Eligibility",
    icon: CheckCircle2,
    content: (
      <>
        <p>You can request a full refund within 5 days of your first purchase if:</p>
        <ul className="list-disc pl-5 space-y-2 pt-1 text-zinc-400">
          <li>You are a new customer on a new plan.</li>
          <li>
            The server has been used for less than 12 hours of active play, or has not been used at all.
          </li>
          <li>
            Your account is in good standing and you have not breached our Terms of Service.
          </li>
        </ul>
      </>
    ),
  },
  {
    num: "03",
    shortLabel: "Non-refundable items",
    title: "Non-refundable items",
    icon: Ban,
    content: (
      <ul className="list-disc pl-5 space-y-2 text-zinc-400">
        <li>Renewal charges, unless you request a refund within 24 hours of the renewal.</li>
        <li>Setup fees and add-on services such as extra storage, dedicated IPs, or backups.</li>
        <li>Plans or servers removed for breaching our Terms of Service or Acceptable Use Policy.</li>
        <li>Third-party costs, such as game licences you purchased elsewhere.</li>
      </ul>
    ),
  },
  {
    num: "04",
    shortLabel: "How to request",
    title: "How to request",
    icon: Send,
    content: (
      <p>
        Send a refund request from your control panel under Billing, or email{" "}
        <a href="mailto:billing@obrixcloud.com" className="text-[#3B82F6] hover:underline">
          billing@obrixcloud.com
        </a>
        . Include your order ID and the reason for the request. We will confirm receipt within 1 business day.
      </p>
    ),
  },
  {
    num: "05",
    shortLabel: "Processing time",
    title: "Processing time",
    icon: Clock,
    content: (
      <p>
        Approved refunds are sent to your original payment method. Card and net banking refunds usually take 3 to 7 business days to appear, and UPI refunds usually take 1 to 2 business days. Your bank may take extra time to post the credit.
      </p>
    ),
  },
  {
    num: "06",
    shortLabel: "Cancellations",
    title: "Cancellations",
    icon: Server,
    content: (
      <p>
        You can cancel at any time from your control panel. Cancelling stops future renewals. Your server stays active until the end of the period you have already paid for, and we do not refund the unused part of that period unless section 02 applies.
      </p>
    ),
  },
  {
    num: "07",
    shortLabel: "Service credits",
    title: "Service credits",
    icon: Gift,
    content: (
      <p>
        If we miss our uptime target, you may be eligible for service credits instead of a refund. Credits are applied to your next invoice. Details are in our SLA.
      </p>
    ),
  },
  {
    num: "08",
    shortLabel: "Chargebacks",
    title: "Chargebacks",
    icon: AlertTriangle,
    content: (
      <p>
        Please contact us before raising a chargeback with your bank. We can usually resolve billing issues quickly. If a chargeback is filed without contacting us, we may suspend the service while it is investigated.
      </p>
    ),
  },
  {
    num: "09",
    shortLabel: "Changes",
    title: "Changes",
    icon: RefreshCw,
    content: (
      <p>
        We may update this policy from time to time. Changes apply to purchases made after the effective date shown above.
      </p>
    ),
  },
  {
    num: "10",
    shortLabel: "Contact",
    title: "Contact",
    icon: Mail,
    content: (
      <p>
        Questions about refunds? Write to{" "}
        <a href="mailto:billing@obrixcloud.com" className="text-[#3B82F6] hover:underline">
          billing@obrixcloud.com
        </a>{" "}
        or contact us through our official Discord support desk.
      </p>
    ),
  },
];

export function RefundPage() {
  const sectionIds = sections.map((s) => s.num);
  const [activeId, setActiveId] = useActiveSection(sectionIds, "01");

  return (
    <div className="min-h-screen bg-[#000000] text-foreground antialiased selection:bg-[#3B82F6]/30 selection:text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24">
        {/* Header Section */}
        <div className="mb-14 sm:mb-20 space-y-3">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#3B82F6] block">
            LEGAL
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            Refund Policy
          </h1>
          <p className="text-xs font-mono text-zinc-500 pt-1">
            Last updated: May 2026 &nbsp;·&nbsp; Effective: May 2026
          </p>
          <p className="font-ibm-plex text-[22px] leading-relaxed text-zinc-300 max-w-3xl pt-2">
            This policy explains when you can get your money back for an ObrixCloud plan, and how to ask for it.
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sidebar: CONTENTS with interactive glowing scroll spy */}
          <LegalTableOfContents sections={sections} activeId={activeId} onSelect={setActiveId} />

          {/* Right Main Content */}
          <div className="lg:col-span-9 space-y-12 sm:space-y-16">
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <section
                  key={sec.num}
                  id={`section-${sec.num}`}
                  className="scroll-mt-24 border-b border-white/[0.08] pb-10 sm:pb-14 last:border-b-0"
                >
                  <ScrollReveal direction="up">
                    <div className="flex items-start gap-4 sm:gap-6">
                      <div className="shrink-0 pt-0.5">
                        <Icon className="h-6 w-6 text-[#3B82F6] stroke-[1.75]" />
                      </div>
                      <div className="space-y-2 min-w-0 flex-1">
                        <span className="text-xs font-mono font-bold text-[#3B82F6] block tracking-wider">
                          {sec.num}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                          {sec.title}
                        </h2>
                        <div className="font-ibm-plex text-sm sm:text-base text-zinc-400 leading-relaxed space-y-3 pt-2">
                          {sec.content}
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                </section>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
