export const PRIMARY_PILL_GRADIENT = "linear-gradient(135deg, #3B82F6, #2563EB)";

/**
 * Diagonal hover light-sheen streak rendered inside interactive pill buttons.
 * Parent element must include `group relative overflow-hidden`.
 */
export function ButtonSheen() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[450%] motion-reduce:hidden"
    />
  );
}
