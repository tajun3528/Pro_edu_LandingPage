type ArrowButtonProps = {
  direction: "left" | "right";
  onClick: () => void;
  className?: string;
};

export default function ArrowButton({
  direction,
  onClick,
  className = "",
}: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={direction === "left" ? "Previous" : "Next"}
      onClick={onClick}
      className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/25 text-white hover:bg-white/50 ${className}`}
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