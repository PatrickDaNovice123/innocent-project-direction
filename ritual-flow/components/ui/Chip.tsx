type ChipProps = {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Chip({ children, active = false, onClick, type = "button" }: ChipProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm transition ${
        active
          ? "border-forest bg-forest text-cream"
          : "border-forest/20 bg-white/60 text-forest hover:border-forest/60"
      }`}
    >
      {children}
    </button>
  );
}
