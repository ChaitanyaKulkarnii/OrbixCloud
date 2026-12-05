import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalTableOfContents, useActiveSection } from "@/components/LegalTableOfContents";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  FileText,
  Server,
  User,
  CreditCard,
  Ban,
  ShieldCheck,
  Activity,
  XCircle,
  AlertTriangle,
  Scale,
  Mail,
} from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — ObrixCloud" },
      {
        name: "description",
        content:
          "These terms set out the rules for using ObrixCloud hosting services. Please read them carefully before you order a server.",
      },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    num: "01",
    shortLabel: "Acceptance",
    title: "Acceptance of these terms",
    icon: FileText,
    content: (
      <>
        <p>
          By creating an account or using any ObrixCloud service, you agree to these Terms of Service and to our Privacy Policy. If you use the service for a business, you confirm that you can bind that business to these terms.
        </p>
        <p>
          If you do not agree, do not use the service. We may update these terms from time to time, and we will notify you of material changes before they take effect.
        </p>
      </>
    ),
  },
  {
    num: "02",
    shortLabel: "Our services",
    title: "Our services",
    icon: Server,
    content: (
      <p>
        ObrixCloud provides game server hosting and related infrastructure. The features, games supported, server locations and plan limits are described on our website and may change over time.
      </p>
    ),
  },
  {
    num: "03",
    shortLabel: "Your account",
    title: "Your account",
    icon: User,
    content: (
      <>
        <p>
          You must provide accurate information when you register and keep your login details secure. You are responsible for all activity under your account.
        </p>
        <p>
          You must be at least 14 years old, or have permission from a parent or guardian, to create an account.
        </p>
      </>
    ),
  },
  {
    num: "04",
    shortLabel: "Payments",
    title: "Payments and billing",
    icon: CreditCard,
    content: (
      <>
        <p>
          Plans are billed in advance on the cycle you select. Prices are shown in Indian rupees and include applicable taxes unless stated otherwise.
        </p>
        <ul className="list-disc pl-5 space-y-2 pt-1 text-zinc-400">
          <li>Renewals happen automatically until you cancel.</li>
          <li>
            Refunds are handled under our refund policy: see our Refund Policy for complete conditions.
          </li>
          <li>Failed payments may lead to suspension after 3 days grace period.</li>
        </ul>
      </>
    ),
  },
  {
    num: "05",
    shortLabel: "Acceptable use",
    title: "Acceptable use",
    icon: Ban,
    content: (
      <p>
        You may not use ObrixCloud to host or distribute anything that breaks the law or harms others. This includes malware, spam, illegal content, attacks on other networks, and unauthorised mining or resource abuse.
      </p>
    ),
  },
  {
    num: "06",
    shortLabel: "Data and privacy",
    title: "Your data and privacy",
    icon: ShieldCheck,
    content: (
      <p>
        You own the content you store on your server. We process personal data as described in our Privacy Policy and handle it in line with the Information Technology Act, 2000 and the Digital Personal Data Protection Act, 2023.
      </p>
    ),
  },
  {
    num: "07",
    shortLabel: "Uptime and changes",
    title: "Uptime and service changes",
    icon: Activity,
    content: (
      <>
        <p>
          We aim for 99.9% monthly uptime. Planned maintenance is announced in advance where possible. If we fall short, service credits are available as set out in our SLA.
        </p>
        <p>
          We may add, change or retire features. We will give reasonable notice before removing a feature you rely on.
        </p>
      </>
    ),
  },
  {
    num: "08",
    shortLabel: "Termination",
    title: "Termination",
    icon: XCircle,
    content: (
      <>
        <p>
          You can cancel at any time from your control panel. We may suspend or terminate your service if you break these terms, after notice where the law requires it.
        </p>
        <p>
          On termination, your server and its data are deleted after 7 days unless the law requires us to keep them.
        </p>
      </>
    ),
  },
  {
    num: "09",
    shortLabel: "Liability",
    title: "Limitation of liability",
    icon: AlertTriangle,
    content: (
      <p>
        To the extent permitted by law, ObrixCloud is not liable for indirect or consequential losses, including lost profits or lost game progress. Our total liability is limited to the fees you paid in the 30 days before the claim arose.
      </p>
    ),
  },
  {
    num: "10",
    shortLabel: "Governing law",
    title: "Governing law",
    icon: Scale,
    content: (
      <p>
        These terms are governed by the laws of India. Disputes fall under the exclusive jurisdiction of the competent courts in India.
      </p>
    ),
  },
  {
    num: "11",
    shortLabel: "Contact",
    title: "Contact",
    icon: Mail,
    content: (
      <p>
        Questions about these terms? Write to us at{" "}
        <a href="mailto:support@obrixcloud.com" className="text-[#3B82F6] hover:underline">
          support@obrixcloud.com
        </a>{" "}
        or submit a ticket in our client portal.
      </p>
    ),
  },
];

export function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-zinc-500 pt-1">
            Last updated: May 2026 &nbsp;·&nbsp; Effective: May 2026
          </p>
          <p className="font-ibm-plex text-[22px] leading-relaxed text-zinc-300 max-w-3xl pt-2">
            These terms set out the rules for using ObrixCloud hosting services. Please read them carefully before you order a server.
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
