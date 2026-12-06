import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PlanCard, type PlanCardData } from "@/components/PlanCard";
import { LocationBanners } from "@/components/LocationBanners";
import { Cpu, Server, HardDrive, FolderOpen, Zap, Shield, Check, RotateCcw } from "lucide-react";
import minecraftHero from "@/assets/hero/minecraft.jpg";
import minecraftHeroWide from "@/assets/games/minecraft-hero-wide.jpg";
import stoneEnv from "@/assets/mc-realms/stone.jpg";
import coalEnv from "@/assets/mc-realms/coal.jpg";
import ironEnv from "@/assets/mc-realms/iron.jpg";
import goldEnv from "@/assets/mc-realms/gold.jpg";
import lapisEnv from "@/assets/mc-realms/lapis.jpg";
import redstoneEnv from "@/assets/mc-realms/redstone.jpg";
import diamondEnv from "@/assets/mc-realms/diamond.jpg";
import netheriteEnv from "@/assets/mc-realms/netherite.jpg";
import stoneIcon from "@/assets/mc-icons/stone.webp";
import coalIcon from "@/assets/mc-icons/coal.webp";
import ironIcon from "@/assets/mc-icons/iron.webp";
import goldIcon from "@/assets/mc-icons/gold.webp";
import diamondIcon from "@/assets/mc-icons/diamond.webp";
import netheriteIcon from "@/assets/mc-icons/netherite.webp";
import bedrockIcon from "@/assets/mc-icons/bedrock.webp";
import beaconIcon from "@/assets/mc-icons/beacon.webp";
import lapisIcon from "@/assets/mc-icons/lapis.webp";
import redstoneIcon from "@/assets/mc-icons/redstone.webp";
import barrierIcon from "@/assets/mc-icons/barrier.svg";

export const Route = createFileRoute("/minecraft")({
  head: () => ({
    meta: [
      { title: "Minecraft Server Hosting — Obrix Cloud" },
      { name: "description", content: "Budget, Premium, Deluxe & Legacy Minecraft server hosting starting at ₹38/mo. DDoS protected, instant setup, 24/7 support." },
    ],
  }),
  component: MinecraftPage,
});

export type Tier = "legacy" | "budget" | "premium" | "deluxe";

const tierOptions: { id: Tier; label: string; icon: typeof Zap; color: string }[] = [
  { id: "legacy", label: "Legacy", icon: Shield, color: "cyan" },
  { id: "budget", label: "Budget", icon: Server, color: "emerald" },
  { id: "premium", label: "Premium", icon: Zap, color: "success" },
  { id: "deluxe", label: "Deluxe", icon: Cpu, color: "violet" },
];

const features = [
  "Premium Game Panel",
  "Advanced DDoS Protection",
  "SFTP Access",
  "All Versions",
  "24/7 Support",
  "Auto Backups",
];

const make = (
  name: string, ram: string, cpu: string, storage: string,
  backups: string, priceInr: number, image: string, tier: Tier, popular?: boolean,
): PlanCardData & { tier: Tier } => ({
  name,
  subtitle: `${tier.charAt(0).toUpperCase() + tier.slice(1)} Minecraft Server`,
  price: priceInr / 86.5,
  image,
  popular,
  tier,
  specs: [
    { icon: Server, label: "RAM", value: ram },
    { icon: Cpu, label: "CPU", value: cpu },
    { icon: HardDrive, label: "NVMe", value: storage },
    { icon: FolderOpen, label: "Backups", value: backups },
  ],
  features,
  orderLink: "https://discord.gg/YH3xabRKRk",
});

const plans: (PlanCardData & { tier: Tier })[] = [
  // Legacy Tier
  make("Stone", "2 GB RAM", "100% CPU", "10 GB NVMe", "1 Auto Backup", 38, stoneIcon, "legacy"),
  make("Coal", "4 GB RAM", "150% CPU", "20 GB NVMe", "2 Auto Backups", 75, coalIcon, "legacy"),
  make("Iron", "6 GB RAM", "200% CPU", "30 GB NVMe", "2 Auto Backups", 100, ironIcon, "legacy"),
  make("Gold", "8 GB RAM", "250% CPU", "40 GB NVMe", "3 Auto Backups", 147, goldIcon, "legacy"),
  make("Lapis", "12 GB RAM", "300% CPU", "50 GB NVMe", "3 Auto Backups", 220, lapisIcon, "legacy"),
  make("Redstone", "16 GB RAM", "350% CPU", "60 GB NVMe", "4 Auto Backups", 300, redstoneIcon, "legacy"),
  make("Diamond", "24 GB RAM", "500% CPU", "80 GB NVMe", "5 Auto Backups", 410, diamondIcon, "legacy", true),
  make("Netherite", "32 GB RAM", "650% CPU", "100 GB NVMe", "6 Auto Backups", 600, netheriteIcon, "legacy"),
  make("Bedrock", "48 GB RAM", "800% CPU", "120 GB NVMe", "8 Auto Backups", 750, bedrockIcon, "legacy"),
  make("Beacon", "64 GB RAM", "1000% CPU", "150 GB NVMe", "10 Auto Backups", 900, beaconIcon, "legacy"),

  // Budget Tier
  make("Stone", "2 GB RAM", "100% CPU", "10 GB NVMe", "1 Auto Backup", 49, stoneIcon, "budget"),
  make("Coal", "4 GB RAM", "150% CPU", "20 GB NVMe", "2 Auto Backups", 89, coalIcon, "budget"),
  make("Iron", "6 GB RAM", "200% CPU", "30 GB NVMe", "2 Auto Backups", 129, ironIcon, "budget"),
  make("Gold", "8 GB RAM", "250% CPU", "40 GB NVMe", "3 Auto Backups", 169, goldIcon, "budget"),
  make("Lapis", "12 GB RAM", "300% CPU", "50 GB NVMe", "3 Auto Backups", 249, lapisIcon, "budget"),
  make("Redstone", "16 GB RAM", "350% CPU", "60 GB NVMe", "4 Auto Backups", 329, redstoneIcon, "budget"),
  make("Diamond", "24 GB RAM", "500% CPU", "80 GB NVMe", "5 Auto Backups", 450, diamondIcon, "budget", true),
  make("Netherite", "32 GB RAM", "650% CPU", "100 GB NVMe", "6 Auto Backups", 600, netheriteIcon, "budget"),
  make("Bedrock", "48 GB RAM", "800% CPU", "120 GB NVMe", "8 Auto Backups", 829, bedrockIcon, "budget"),
  make("Beacon", "64 GB RAM", "1000% CPU", "150 GB NVMe", "10 Auto Backups", 950, beaconIcon, "budget"),

  // Premium Tier
  make("Stone", "2 GB RAM", "100% CPU", "10 GB NVMe", "1 Auto Backup", 89, stoneIcon, "premium"),
  make("Coal", "4 GB RAM", "150% CPU", "20 GB NVMe", "2 Auto Backups", 169, coalIcon, "premium"),
  make("Iron", "6 GB RAM", "200% CPU", "30 GB NVMe", "2 Auto Backups", 249, ironIcon, "premium"),
  make("Gold", "8 GB RAM", "250% CPU", "40 GB NVMe", "3 Auto Backups", 325, goldIcon, "premium"),
  make("Lapis", "12 GB RAM", "300% CPU", "50 GB NVMe", "3 Auto Backups", 480, lapisIcon, "premium"),
  make("Redstone", "16 GB RAM", "350% CPU", "60 GB NVMe", "4 Auto Backups", 630, redstoneIcon, "premium"),
  make("Diamond", "24 GB RAM", "500% CPU", "80 GB NVMe", "5 Auto Backups", 940, diamondIcon, "premium", true),
  make("Netherite", "32 GB RAM", "650% CPU", "100 GB NVMe", "6 Auto Backups", 1200, netheriteIcon, "premium"),
  make("Bedrock", "48 GB RAM", "800% CPU", "120 GB NVMe", "8 Auto Backups", 1700, bedrockIcon, "premium"),
  make("Beacon", "64 GB RAM", "1000% CPU", "150 GB NVMe", "10 Auto Backups", 2200, beaconIcon, "premium"),

  // Deluxe Tier
  make("Stone", "2 GB RAM", "100% CPU", "10 GB NVMe", "1 Auto Backup", 250, stoneIcon, "deluxe"),
  make("Coal", "4 GB RAM", "150% CPU", "20 GB NVMe", "2 Auto Backups", 500, coalIcon, "deluxe"),
  make("Iron", "6 GB RAM", "200% CPU", "30 GB NVMe", "2 Auto Backups", 750, ironIcon, "deluxe"),
  make("Gold", "8 GB RAM", "250% CPU", "40 GB NVMe", "3 Auto Backups", 1000, goldIcon, "deluxe"),
  make("Lapis", "12 GB RAM", "300% CPU", "50 GB NVMe", "3 Auto Backups", 1450, lapisIcon, "deluxe"),
  make("Redstone", "16 GB RAM", "350% CPU", "60 GB NVMe", "4 Auto Backups", 1900, redstoneIcon, "deluxe"),
  make("Diamond", "24 GB RAM", "500% CPU", "80 GB NVMe", "5 Auto Backups", 2700, diamondIcon, "deluxe", true),
  make("Netherite", "32 GB RAM", "650% CPU", "100 GB NVMe", "6 Auto Backups", 3600, netheriteIcon, "deluxe"),
  make("Bedrock", "48 GB RAM", "800% CPU", "120 GB NVMe", "8 Auto Backups", 4200, bedrockIcon, "deluxe"),
  make("Beacon", "64 GB RAM", "1000% CPU", "150 GB NVMe", "10 Auto Backups", 5600, beaconIcon, "deluxe"),
];

interface MaterialRealm {
  realmTitle: string;
  tagline: string;
  accent: string;
  glowRgba: string;
  bgGradient: string;
  envImage: string;
}

const MATERIAL_REALMS: Record<string, MaterialRealm> = {
  Stone: {
    realmTitle: "The Foundation Realm",
    tagline: "Carved from solid bedrock-era stone for reliable starter worlds and small friend groups.",
    accent: "#94a3b8",
    glowRgba: "rgba(148, 163, 184, 0.22)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(148, 163, 184, 0.16), transparent 60%), radial-gradient(circle at 80% 80%, rgba(71, 85, 105, 0.18), transparent 55%)",
    envImage: stoneEnv,
  },
  Coal: {
    realmTitle: "The Underground Realm",
    tagline: "Deep-cavern endurance built to keep survival worlds burning bright around the clock.",
    accent: "#9ca3af",
    glowRgba: "rgba(100, 116, 139, 0.24)",
    bgGradient:
      "radial-gradient(circle at 35% 30%, rgba(71, 85, 105, 0.24), transparent 60%), radial-gradient(circle at 75% 75%, rgba(30, 41, 59, 0.35), transparent 60%)",
    envImage: coalEnv,
  },
  Iron: {
    realmTitle: "The Industrial Realm",
    tagline: "Forged for growing SMPs, automated farms, and steady everyday multiplayer performance.",
    accent: "#cbd5e1",
    glowRgba: "rgba(203, 213, 225, 0.22)",
    bgGradient:
      "radial-gradient(circle at 50% 20%, rgba(203, 213, 225, 0.15), transparent 60%), radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.14), transparent 55%)",
    envImage: ironEnv,
  },
  Gold: {
    realmTitle: "The Treasure Realm",
    tagline: "Warm subterranean vaults crafted for active communities, plugins, and custom worlds.",
    accent: "#fbbf24",
    glowRgba: "rgba(245, 158, 11, 0.22)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(245, 158, 11, 0.16), transparent 60%), radial-gradient(circle at 80% 75%, rgba(217, 119, 6, 0.14), transparent 55%)",
    envImage: goldEnv,
  },
  Lapis: {
    realmTitle: "The Mystic Realm",
    tagline: "Deep arcane crystal energy tailored for enchanted realms, custom plugins, and smooth tick rates.",
    accent: "#60a5fa",
    glowRgba: "rgba(59, 130, 246, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(59, 130, 246, 0.24), transparent 62%), radial-gradient(circle at 25% 80%, rgba(37, 99, 235, 0.2), transparent 55%)",
    envImage: lapisEnv,
  },
  Redstone: {
    realmTitle: "The Power Realm",
    tagline: "High-voltage underground circuitry engineered for complex redstone contraptions and mods.",
    accent: "#f87171",
    glowRgba: "rgba(239, 68, 68, 0.24)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(239, 68, 68, 0.2), transparent 60%), radial-gradient(circle at 75% 80%, rgba(185, 28, 28, 0.18), transparent 55%)",
    envImage: redstoneEnv,
  },
  Diamond: {
    realmTitle: "The Crystal Realm",
    tagline: "Brilliant cyan cavern power built for bustling communities, heavy plugins, and modpacks.",
    accent: "#22d3ee",
    glowRgba: "rgba(34, 211, 238, 0.25)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(34, 211, 238, 0.22), transparent 60%), radial-gradient(circle at 25% 80%, rgba(59, 130, 246, 0.18), transparent 55%)",
    envImage: diamondEnv,
  },
  Netherite: {
    realmTitle: "The Nether Realm",
    tagline: "Ancient obsidian-forged resilience for massive modded worlds and relentless uptime.",
    accent: "#c084fc",
    glowRgba: "rgba(168, 85, 247, 0.24)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(168, 85, 247, 0.18), transparent 60%), radial-gradient(circle at 75% 80%, rgba(127, 29, 29, 0.18), transparent 55%)",
    envImage: netheriteEnv,
  },
  Bedrock: {
    realmTitle: "The Eternal Realm",
    tagline: "Unbreakable foundation capacity for sprawling networks and high-population servers.",
    accent: "#818cf8",
    glowRgba: "rgba(99, 102, 241, 0.24)",
    bgGradient:
      "radial-gradient(circle at 50% 25%, rgba(99, 102, 241, 0.2), transparent 60%), radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.16), transparent 55%)",
    envImage: diamondEnv,
  },
  Beacon: {
    realmTitle: "The Celestial Realm",
    tagline: "Peak sky-beam infrastructure for flagship networks, mega-modpacks, and massive playerbases.",
    accent: "#38bdf8",
    glowRgba: "rgba(56, 189, 248, 0.28)",
    bgGradient:
      "radial-gradient(circle at 50% 20%, rgba(56, 189, 248, 0.24), transparent 60%), radial-gradient(circle at 80% 80%, rgba(96, 165, 250, 0.18), transparent 55%)",
    envImage: goldEnv,
  },
};

const AMBIENT_BLOCKS = [
  { src: stoneIcon, top: "12%", left: "4%", size: "h-16 w-16", delay: "0s", cls: "mc-float-slow", depth: "opacity-[0.14] blur-[1.5px]" },
  { src: diamondIcon, top: "20%", right: "5%", size: "h-14 w-14", delay: "1.2s", cls: "mc-float-medium", depth: "opacity-[0.20] blur-[0.5px]" },
  { src: coalIcon, top: "36%", left: "7%", size: "h-10 w-10", delay: "2.4s", cls: "mc-float-medium", depth: "opacity-[0.16] blur-[0.5px]" },
  { src: lapisIcon, top: "48%", left: "3%", size: "h-14 w-14", delay: "1.9s", cls: "mc-float-slow", depth: "opacity-[0.18] blur-[1px]" },
  { src: redstoneIcon, top: "58%", right: "4%", size: "h-12 w-12", delay: "0.8s", cls: "mc-float-medium", depth: "opacity-[0.20] blur-[0.5px]" },
  { src: ironIcon, top: "70%", right: "8%", size: "h-10 w-10", delay: "2.9s", cls: "mc-float-slow", depth: "opacity-[0.14] blur-[1.5px]" },
  { src: netheriteIcon, top: "78%", left: "8%", size: "h-14 w-14", delay: "1.7s", cls: "mc-float-slow", depth: "opacity-[0.18] blur-[1px]" },
  { src: goldIcon, top: "86%", right: "10%", size: "h-12 w-12", delay: "2.6s", cls: "mc-float-medium", depth: "opacity-[0.18] blur-[0.5px]" },
];

const AMBIENT_PARTICLES = [
  { top: "14%", left: "18%", size: "h-1 w-1", delay: "0s" },
  { top: "22%", left: "82%", size: "h-1.5 w-1.5", delay: "1.1s" },
  { top: "29%", left: "36%", size: "h-1 w-1", delay: "2.6s" },
  { top: "38%", left: "64%", size: "h-1 w-1", delay: "0.9s" },
  { top: "44%", left: "12%", size: "h-1.5 w-1.5", delay: "2.3s" },
  { top: "50%", left: "89%", size: "h-1 w-1", delay: "0.7s" },
  { top: "56%", left: "46%", size: "h-1 w-1", delay: "1.5s" },
  { top: "63%", left: "26%", size: "h-1.5 w-1.5", delay: "1.8s" },
  { top: "69%", left: "74%", size: "h-1 w-1", delay: "2.9s" },
  { top: "76%", left: "58%", size: "h-1.5 w-1.5", delay: "0.4s" },
  { top: "83%", left: "19%", size: "h-1 w-1", delay: "2.1s" },
  { top: "89%", left: "43%", size: "h-1 w-1", delay: "1.4s" },
  { top: "34%", left: "54%", size: "h-1 w-1", delay: "3.2s" },
  { top: "72%", left: "91%", size: "h-1 w-1", delay: "3.6s" },
];

interface MinecraftFlipCardProps {
  plan: PlanCardData & { tier: Tier };
  cardKey: string;
  isFlipped: boolean;
  onActivate: (key: string) => void;
  onDeactivate: (key: string) => void;
  onToggle: (key: string) => void;
}

function MinecraftFlipCard({
  plan,
  cardKey,
  isFlipped,
  onActivate,
  onDeactivate,
  onToggle,
}: MinecraftFlipCardProps) {
  const realm = MATERIAL_REALMS[plan.name] ?? MATERIAL_REALMS.Stone;
  const specMap = Object.fromEntries(plan.specs.map((s) => [s.label, s.value]));
  const benefits = [
    `${specMap.RAM ?? ""} & ${specMap.CPU ?? ""}`.trim(),
    `${specMap.NVMe ?? ""} with ${specMap.Backups ?? ""}`.trim(),
    plan.features.includes("Advanced DDoS Protection")
      ? "Advanced DDoS Protection & Game Panel"
      : plan.features[0] ?? "24/7 Support",
  ];

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isFlipped}
      aria-label={`${plan.name} — ${realm.realmTitle}. Press Enter or tap to flip card.`}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") onActivate(cardKey);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") onDeactivate(cardKey);
      }}
      onClick={() => onToggle(cardKey)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onToggle(cardKey);
        } else if (e.key === "Escape" && isFlipped) {
          e.preventDefault();
          onDeactivate(cardKey);
        }
      }}
      className="mc-perspective relative h-full cursor-pointer rounded-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070c]"
    >
      <div className={`mc-flip-inner relative h-full w-full ${isFlipped ? "is-flipped" : ""}`}>
        {/* Front Side: Preserved Approved PlanCard */}
        <div className={`mc-flip-face relative h-full ${isFlipped ? "pointer-events-none" : ""}`}>
          <PlanCard plan={plan} />
        </div>

        {/* Back Side: Minecraft Material Realm */}
        <div
          className={`mc-flip-face mc-flip-back absolute inset-0 flex h-full flex-col overflow-hidden rounded-none border bg-[#080c14] p-5 sm:p-5.5 font-ibm-plex ${
            isFlipped ? "pointer-events-auto" : "pointer-events-none"
          } ${
            plan.popular
              ? "border-[#3B82F6]/70 shadow-[0_0_35px_-5px_rgba(59,130,246,0.3)]"
              : "border-white/15 shadow-[0_16px_40px_-15px_rgba(0,0,0,0.85)]"
          }`}
        >
          {/* Material Atmospheric Backdrop */}
          <div
            className="pointer-events-none absolute inset-0 z-0"
            style={{ background: realm.bgGradient }}
          />
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#070b12]/70 via-[#070b12]/55 to-[#070b12]/95" />

          {/* Top Bar */}
          <div className="relative z-10 mb-4 flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1.5 border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-200"
              style={{ borderColor: `${realm.accent}44` }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: realm.accent }}
              />
              {plan.name}
            </span>

            <button
              type="button"
              aria-label={`Return ${plan.name} card to front`}
              onClick={(e) => {
                e.stopPropagation();
                onDeactivate(cardKey);
              }}
              className="inline-flex items-center gap-1 border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              Front
            </button>
          </div>

          {/* Material Emblem & Realm Title */}
          <div className="relative z-10 mb-4 flex flex-col items-center text-center">
            <div
              className="mb-3 flex h-16 w-16 items-center justify-center border border-white/15 bg-black/40 p-2 shadow-inner"
              style={{
                borderColor: `${realm.accent}55`,
                boxShadow: `0 0 28px -6px ${realm.glowRgba}`,
              }}
            >
              {plan.image && (
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="h-11 w-11 object-contain"
                  style={{ imageRendering: "pixelated" }}
                />
              )}
            </div>
            <h3 className="text-lg font-bold tracking-tight text-white">
              {realm.realmTitle}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-300/90">
              {realm.tagline}
            </p>
          </div>

          <div className="relative z-10 my-3 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

          {/* Plan-Backed Benefits */}
          <div className="relative z-10 mb-5 space-y-2.5">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" strokeWidth={2.5} />
                <span className="leading-snug">{benefit}</span>
              </div>
            ))}
          </div>

          {/* Accessible Order CTA */}
          <div className="relative z-10 mt-auto pt-2">
            <a
              href={plan.orderLink || "https://discord.gg/YH3xabRKRk"}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="relative inline-flex w-full cursor-pointer items-center justify-center rounded-none border border-[#2563EB] border-b-[4px] border-b-[#1D4ED8] bg-[#3B82F6] py-3 px-4 text-xs font-bold uppercase tracking-wider text-white shadow-[0_3px_12px_rgba(59,130,246,0.3)] transition-all duration-100 hover:bg-[#60A5FA] hover:text-black hover:border-b-[#2563EB] hover:shadow-[0_4px_18px_rgba(96,165,250,0.45)] hover:-translate-y-0.5 active:translate-y-[2px] active:border-b-[2px] active:border-b-[#1D4ED8] active:shadow-none active:brightness-90 select-none"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MinecraftPage() {
  const [tier, setTier] = useState<Tier>("legacy");
  const [activeCardKey, setActiveCardKey] = useState<string | null>(null);
  const filtered = plans.filter((p) => p.tier === tier);

  const activePlan = activeCardKey
    ? filtered.find((p) => `${p.tier}-${p.name}` === activeCardKey) ?? null
    : null;

  const activeRealm = activePlan ? MATERIAL_REALMS[activePlan.name] ?? null : null;

  useEffect(() => {
    const sources = new Set<string>([
      minecraftHeroWide,
      ...Object.values(MATERIAL_REALMS).map((r) => r.envImage),
    ]);
    sources.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background">
      {/* Interactive Minecraft Universe Background (Layer A: Default + Layer B: Active Material) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070c]">
        {/* Layer A: Default Minecraft Environment Image (fades out when a material realm is active) */}
        <img
          src={minecraftHeroWide}
          alt=""
          className={`absolute inset-0 h-full w-full scale-105 object-cover brightness-[0.82] saturate-100 transition-opacity duration-500 ease-out ${
            activeRealm ? "opacity-0" : "opacity-[0.38]"
          }`}
        />

        {/* Layer B: Material-Specific Environment Images (vivid crossfade on hover/select) */}
        {Object.entries(MATERIAL_REALMS).map(([name, realm]) => {
          const isActive = activePlan?.name === name;
          return (
            <img
              key={`env-img-${name}`}
              src={realm.envImage}
              alt=""
              className={`absolute inset-0 h-full w-full scale-105 object-cover brightness-[0.95] saturate-110 transition-opacity duration-500 ease-out ${
                isActive ? "opacity-[0.75]" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Dark OrbixCloud protective vignette (lighter when a material image is active so the world is clearly visible) */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-[#05070c]/80 via-[#05070c]/45 to-[#05070c]/90 transition-opacity duration-500 ${
            activeRealm ? "opacity-60" : "opacity-100"
          }`}
        />
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            activeRealm ? "opacity-50" : "opacity-100"
          }`}
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 35%, rgba(5, 7, 12, 0.72) 90%)",
          }}
        />

        {/* Layer A: Default atmospheric cave/pixel grid & depth */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 18%, rgba(59, 130, 246, 0.16), transparent 46%), radial-gradient(circle at 82% 72%, rgba(96, 165, 250, 0.11), transparent 52%), linear-gradient(to right, rgba(59, 130, 246, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.035) 1px, transparent 1px)",
            backgroundSize: "100% 100%, 100% 100%, 44px 44px, 44px 44px",
          }}
        />

        {/* Soft atmospheric blue cave fog */}
        <div
          className="mc-fog-drift absolute -inset-x-20 top-1/4 h-[60vh]"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 50%, rgba(59, 130, 246, 0.10), transparent 70%)",
          }}
        />

        {/* Distant stepped Minecraft voxel terrain silhouettes (hidden when material image is active) */}
        <svg
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
          className={`mc-parallax-slow absolute bottom-0 left-0 h-56 w-full transition-opacity duration-500 sm:h-72 ${
            activeRealm ? "opacity-0" : "opacity-45"
          }`}
        >
          {/* Far voxel ridge */}
          <path
            d="M0,320 L0,210 L80,210 L80,170 L160,170 L160,140 L240,140 L240,190 L340,190 L340,150 L420,150 L420,115 L520,115 L520,165 L620,165 L620,200 L740,200 L740,145 L840,145 L840,120 L940,120 L940,175 L1060,175 L1060,135 L1160,135 L1160,185 L1260,185 L1260,150 L1360,150 L1360,195 L1440,195 L1440,320 Z"
            fill="#0a1220"
          />
          {/* Near voxel cave silhouette */}
          <path
            d="M0,320 L0,255 L110,255 L110,220 L210,220 L210,250 L310,250 L310,215 L410,215 L410,265 L540,265 L540,235 L660,235 L660,275 L790,275 L790,225 L900,225 L900,260 L1020,260 L1020,210 L1140,210 L1140,250 L1280,250 L1280,230 L1440,230 L1440,320 Z"
            fill="#060a13"
          />
        </svg>

        {/* Softly floating Minecraft pixel blocks at different depths */}
        {AMBIENT_BLOCKS.map((b, idx) => (
          <img
            key={idx}
            src={b.src}
            alt=""
            className={`absolute ${b.size} ${b.cls} ${b.depth} drop-shadow-[0_10px_24px_rgba(0,0,0,0.85)]`}
            style={{
              top: b.top,
              left: b.left,
              right: b.right,
              animationDelay: b.delay,
              imageRendering: "pixelated",
            }}
          />
        ))}

        {/* Tiny ambient floating pixel particles (shift tint subtly on active material) */}
        {AMBIENT_PARTICLES.map((pt, idx) => (
          <span
            key={idx}
            className={`mc-particle-drift absolute ${pt.size} transition-colors duration-500`}
            style={{
              top: pt.top,
              left: pt.left,
              animationDelay: pt.delay,
              backgroundColor: activeRealm ? `${activeRealm.accent}88` : "rgba(96, 165, 250, 0.45)",
              boxShadow: activeRealm
                ? `0 0 8px ${activeRealm.glowRgba}`
                : "0 0 6px rgba(96, 165, 250, 0.35)",
            }}
          />
        ))}

        {/* Layer B: Smooth crossfading material atmosphere layers */}
        {Object.entries(MATERIAL_REALMS).map(([name, realm]) => {
          const isActive = activePlan?.name === name;
          return (
            <div
              key={name}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
              style={{ background: realm.bgGradient }}
            />
          );
        })}
      </div>

      <div className="relative z-10">
        <Navbar />

      {/* Hero */}
      <section className="relative w-full overflow-hidden">
        <img
          src={minecraftHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-80 brightness-[1.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/25 to-background" />
        <div className="relative mx-auto flex min-h-[45vh] sm:min-h-[55vh] max-w-7xl flex-col items-center justify-center px-4 py-14 sm:py-24 text-center">
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight">
            Let's play <span className="gradient-text-violet">Minecraft</span>
          </h1>
          <p className="mt-3 sm:mt-5 max-w-xl text-xs sm:text-base text-muted-foreground md:text-lg">
            Multiplayer worlds hosted on the best hardware on the market.
          </p>
        </div>
      </section>

      <LocationBanners />

      {/* Plans */}
      <section id="plans" className="mx-auto max-w-7xl px-4 py-12 sm:py-20">
        <div className="mb-3 text-center">
          <p className="mb-2 inline-flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] sm:tracking-[0.25em] text-muted-foreground">
            <span className="h-px w-6 sm:w-8 bg-primary/40" />
            Plans for servers of all shapes and sizes
            <span className="h-px w-6 sm:w-8 bg-primary/40" />
          </p>
          <h2 className="text-2xl font-extrabold sm:text-4xl md:text-5xl">Choose the perfect plan</h2>
          <h2 className="text-2xl font-extrabold gradient-text-violet sm:text-4xl md:text-5xl">for your community</h2>
        </div>

        {/* Tier switcher buttons */}
        <div className="my-6 sm:my-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/10 bg-card/40 p-1.5 backdrop-blur">
            {tierOptions.map((t) => {
              const active = tier === t.id;
              let activeClass = "";
              if (active) {
                if (t.id === "deluxe") activeClass = "bg-[#00b0ff] text-white shadow-lg shadow-[#00b0ff]/30 font-bold";
                else if (t.id === "legacy") activeClass = "bg-[#38bdf8] text-slate-950 shadow-lg shadow-[#38bdf8]/20";
                else if (t.id === "budget") activeClass = "bg-[#0284c7] text-white shadow-lg shadow-[#0284c7]/20";
                else if (t.id === "premium") activeClass = "bg-[#039be5] text-white shadow-lg shadow-[#039be5]/30 font-bold";
              } else {
                activeClass = "text-muted-foreground hover:text-foreground hover:bg-white/5";
              }

              return (
                <button
                  key={t.id}
                  onClick={() => {
                    setTier(t.id);
                    setActiveCardKey(null);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs sm:px-6 sm:py-3 sm:text-sm font-semibold transition ${activeClass}`}
                >
                  <t.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> {t.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative">
          {/* Environmental glow behind the card grid (crossfades on card hover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-8 z-0 transition-opacity duration-500 ease-out"
            style={{
              opacity: activeRealm ? 0 : 1,
              background:
                "radial-gradient(ellipse 75% 55% at 50% 45%, rgba(59, 130, 246, 0.11), transparent 72%)",
            }}
          />
          {Object.entries(MATERIAL_REALMS).map(([name, realm]) => {
            const isActive = activePlan?.name === name;
            return (
              <div
                key={`grid-glow-${name}`}
                aria-hidden="true"
                className={`pointer-events-none absolute -inset-x-6 -top-8 -bottom-8 z-0 transition-opacity duration-500 ease-out ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background: `radial-gradient(ellipse 75% 55% at 50% 45%, ${realm.glowRgba}, transparent 72%)`,
                }}
              />
            );
          })}

          <div
            className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setActiveCardKey(null);
            }}
          >
            {filtered.map((p) => {
              const cardKey = `${p.tier}-${p.name}`;
              return (
                <MinecraftFlipCard
                  key={cardKey}
                  plan={p}
                  cardKey={cardKey}
                  isFlipped={activeCardKey === cardKey}
                  onActivate={(k) => setActiveCardKey(k)}
                  onDeactivate={(k) =>
                    setActiveCardKey((prev) => (prev === k ? null : prev))
                  }
                  onToggle={(k) =>
                    setActiveCardKey((prev) => (prev === k ? null : k))
                  }
                />
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  );
}
