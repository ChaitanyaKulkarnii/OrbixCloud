import { useEffect, useState } from "react";

export interface TOCSection {
  num: string;
  shortLabel: string;
}

export function useActiveSection(sectionIds: string[], defaultId: string = "01") {
  const [activeId, setActiveId] = useState<string>(defaultId);

  useEffect(() => {
    const handleScroll = () => {
      // If near bottom of page, activate last section
      const scrollPos = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollPos < 120 && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Check section bounding rects
      const headerOffset = 180;
      let current = defaultId;

      for (const id of sectionIds) {
        const el = document.getElementById(`section-${id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= headerOffset) {
            current = id;
          }
        }
      }

      setActiveId(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [sectionIds, defaultId]);

  return [activeId, setActiveId] as const;
}

export function LegalTableOfContents({
  sections,
  activeId,
  onSelect,
}: {
  sections: TOCSection[];
  activeId: string;
  onSelect?: (num: string) => void;
}) {
  return (
    <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
      <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-zinc-500 block">
        CONTENTS
      </span>
      <nav className="relative space-y-2 border-l border-white/[0.08] pl-3 py-1">
        {sections.map((sec) => {
          const isActive = activeId === sec.num;
          return (
            <a
              key={sec.num}
              href={`#section-${sec.num}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(`section-${sec.num}`);
                if (el) {
                  const targetY = el.getBoundingClientRect().top + window.pageYOffset - 90;
                  window.scrollTo({ top: targetY, behavior: "smooth" });
                  onSelect?.(sec.num);
                }
              }}
              className={`group relative flex items-center gap-2.5 transition-all duration-200 py-1.5 ${
                isActive
                  ? "translate-x-1"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {/* Active Indicator Bar on left border */}
              {isActive && (
                <span
                  className="absolute -left-[14px] top-1/2 -translate-y-1/2 h-5 w-[2px] bg-[#3B82F6] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.9)]"
                  aria-hidden="true"
                />
              )}

              {/* Number: Electric Blue when active (matching reference Image 1), muted steel-slate otherwise */}
              <span
                className={`font-mono transition-all duration-200 ${
                  isActive
                    ? "text-sm sm:text-base font-bold text-[#3B82F6]"
                    : "text-xs sm:text-sm text-zinc-500 group-hover:text-zinc-400"
                }`}
              >
                {sec.num}
              </span>

              {/* Title label: Crisp white text with prominent weight, NO fuzzy blurry background glow */}
              <span
                className={`font-ibm-plex transition-all duration-200 tracking-tight ${
                  isActive
                    ? "text-white font-bold text-[17px] sm:text-[18px]"
                    : "text-zinc-400 group-hover:text-zinc-200 text-[15px] font-normal"
                }`}
              >
                {sec.shortLabel}
              </span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}
