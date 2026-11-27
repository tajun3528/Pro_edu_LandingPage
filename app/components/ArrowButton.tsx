type ArrowButtonProps = {
  direction: "left" | "right";
  onClick: () => void;
  tone?: "light" | "brand" | "plain";
  className?: string;
};

const tones = {
  light: "bg-white/25 text-white hover:bg-white/50",
  brand: "bg-brand text-white hover:bg-brand-dark",
  plain:
    "border border-gray-300 bg-white text-gray-500 hover:border-brand hover:text-brand",
};

export default function ArrowButton({
  direction,
  onClick,
  tone = "light",
  className = "",
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous" : "Next"}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-full transition ${tones[tone]} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === "left" ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
      </svg>
    </button>
  );
}