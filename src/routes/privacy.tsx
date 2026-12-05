import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LegalTableOfContents, useActiveSection } from "@/components/LegalTableOfContents";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  Building2,
  Database,
  Sliders,
  Share2,
  MapPin,
  Clock,
  Lock,
  UserCheck,
  Cookie,
  Shield,
  RefreshCw,
  Mail,
} from "lucide-react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — ObrixCloud" },
      {
        name: "description",
        content:
          "This policy explains what personal data ObrixCloud collects, why we collect it, and the choices you have over it.",
      },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    num: "01",
    shortLabel: "Who we are",
    title: "Who we are",
    icon: Building2,
    content: (
      <p>
        ObrixCloud provides game server hosting and cloud infrastructure. For the personal data described here, ObrixCloud is the data controller. You can reach us using the details in section 12.
      </p>
    ),
  },
  {
    num: "02",
    shortLabel: "What we collect",
    title: "What we collect",
    icon: Database,
    content: (
      <ul className="list-disc pl-5 space-y-2 text-zinc-400">
        <li>Account details such as your name, email address, phone number and billing address.</li>
        <li>
          Payment details, which are handled by our payment partner. We do not store full card numbers.
        </li>
        <li>Service data such as server configuration, usage metrics and login records.</li>
        <li>Support messages and any feedback you send us.</li>
      </ul>
    ),
  },
  {
    num: "03",
    shortLabel: "How we use it",
    title: "How we use it",
    icon: Sliders,
    content: (
      <>
        <ul className="list-disc pl-5 space-y-2 text-zinc-400">
          <li>To create and run your account and servers.</li>
          <li>To process payments, send invoices and manage renewals.</li>
          <li>To provide support and respond to your messages.</li>
          <li>To detect abuse, prevent fraud and keep the platform secure.</li>
          <li>To improve our services and tell you about important changes.</li>
        </ul>
        <p className="pt-2">
          Where the law requires your consent, we ask for it first, and you can withdraw it at any time.
        </p>
      </>
    ),
  },
  {
    num: "04",
    shortLabel: "Sharing",
    title: "Sharing",
    icon: Share2,
    content: (
      <>
        <p>We do not sell your personal data. We share it only with:</p>
        <ul className="list-disc pl-5 space-y-2 pt-1 text-zinc-400">
          <li>Infrastructure and data-centre providers that run our servers.</li>
          <li>Payment processors that handle your transactions.</li>
          <li>Email and support tools that help us contact you.</li>
          <li>Authorities, where the law requires us to disclose information.</li>
        </ul>
      </>
    ),
  },
  {
    num: "05",
    shortLabel: "Storage and location",
    title: "Storage and location",
    icon: MapPin,
    content: (
      <p>
        Your data is stored on servers in certified data centres across India, Germany, USA, and Singapore. Where we transfer data outside India, we do so only to countries and providers that meet the standards required by law.
      </p>
    ),
  },
  {
    num: "06",
    shortLabel: "Retention",
    title: "Retention",
    icon: Clock,
    content: (
      <p>
        We keep personal data only as long as needed for the purpose it was collected for. Account data is kept while your account is active and for 30 days after closure. Billing records are kept for as long as tax and accounting law requires.
      </p>
    ),
  },
  {
    num: "07",
    shortLabel: "Security",
    title: "Security",
    icon: Lock,
    content: (
      <p>
        We use encryption in transit, access controls, and regular reviews of our systems. No method of transmission or storage is completely secure, so please use a strong, unique password and keep it private.
      </p>
    ),
  },
  {
    num: "08",
    shortLabel: "Your rights",
    title: "Your rights",
    icon: UserCheck,
    content: (
      <>
        <p>Under the Digital Personal Data Protection Act, 2023, you can:</p>
        <ul className="list-disc pl-5 space-y-2 pt-1 text-zinc-400">
          <li>Ask for a summary of the personal data we hold about you.</li>
          <li>Ask us to correct or update inaccurate data.</li>
          <li>Ask us to erase data that is no longer needed.</li>
          <li>Withdraw consent, and nominate someone to act for you.</li>
          <li>
            Raise a grievance with our grievance officer, and escalate to the Data Protection Board if it is not resolved.
          </li>
        </ul>
      </>
    ),
  },
  {
    num: "09",
    shortLabel: "Cookies and analytics",
    title: "Cookies and analytics",
    icon: Cookie,
    content: (
      <p>
        We use essential cookies to keep you signed in and to remember your settings. With your consent, we also use analytics cookies to understand how the website is used. You can change your cookie choices in your browser settings at any time.
      </p>
    ),
  },
  {
    num: "10",
    shortLabel: "Children",
    title: "Children",
    icon: Shield,
    content: (
      <p>
        Our services are not directed at children under 14 years old. We do not knowingly collect personal data from children without verifiable parental consent. If you believe a child has given us data, contact us and we will delete it.
      </p>
    ),
  },
  {
    num: "11",
    shortLabel: "Changes",
    title: "Changes",
    icon: RefreshCw,
    content: (
      <p>
        We may update this policy from time to time. We will post the new version here and, for material changes, notify you by email before they take effect.
      </p>
    ),
  },
  {
    num: "12",
    shortLabel: "Contact",
    title: "Contact",
    icon: Mail,
    content: (
      <p>
        For privacy questions or to exercise your rights, contact our grievance officer at{" "}
        <a href="mailto:privacy@obrixcloud.com" className="text-[#3B82F6] hover:underline">
          privacy@obrixcloud.com
        </a>{" "}
        or write to our official support desk.
      </p>
    ),
  },
];

export function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-zinc-500 pt-1">
            Last updated: May 2026 &nbsp;·&nbsp; Effective: May 2026
          </p>
          <p className="font-ibm-plex text-[22px] leading-relaxed text-zinc-300 max-w-3xl pt-2">
            This policy explains what personal data ObrixCloud collects, why we collect it, and the choices you have over it.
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
