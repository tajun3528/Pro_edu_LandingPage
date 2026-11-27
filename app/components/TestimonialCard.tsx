type TestimonialCardProps = {
  avatar: string;
  name: string;
  role: string;
  text: string;
  className?: string;
};

export default function TestimonialCard({
  avatar,
  name,
  role,
  text,
  className = "",
}: TestimonialCardProps) {
  return (
    <article
      className={`rounded-lg border border-gray-100 bg-white p-6 shadow-md ${className}`}
    >
      <span className="block text-5xl leading-none text-gray-300">“</span>
      <p className="mt-2 text-xs leading-relaxed text-gray-500">{text}</p>
      <div className="mt-4 text-sm text-yellow-400" aria-label="5 out of 5 stars">
        ★★★★★
      </div>
      <div className="mt-4 flex items-center gap-3">
        <img
          src={avatar}
          alt={name}
          className="h-9 w-9 rounded-full bg-gray-200 object-cover"
        />
        <div>
          <p className="text-xs font-semibold text-ink">{name}</p>
          <p className="text-[10px] text-gray-400">{role}</p>
        </div>
      </div>
    </article>
  );
}