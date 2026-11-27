import { useRef } from "react";
import ArrowButton from "./ArrowButton";
import Button from "./Button";
import SectionHeader from "./SectionHeader";
import TestimonialCard from "./TestimonialCard";

const text =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus laoreet dolor nec imperdiet.";

const testimonials = [
  { avatar: "/avatars/a1.png", name: "Eveleth Warden", role: "Designer", text },
  { avatar: "/avatars/a2.png", name: "Marcus Hale", role: "Developer", text },
  { avatar: "/avatars/a3.png", name: "Priya Nair", role: "Marketer", text },
  { avatar: "/avatars/a4.png", name: "Tom Becker", role: "Photographer", text },
];

export default function Testimonials() {
  const track = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: direction * (el.clientWidth + 24), behavior: "smooth" });
  }

  return (
    <section className="container-x py-16">
      <SectionHeader
        title="Some Students Feedback"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id."
      />

      <div className="mt-10 flex items-center gap-4">
        <div className="hidden shrink-0 lg:block">
          <ArrowButton direction="left" tone="plain" onClick={() => scroll(-1)} />
        </div>

        <div
          ref={track}
          className="flex min-w-0 flex-1 snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <TestimonialCard
              key={t.name}
              {...t}
              className="w-full shrink-0 snap-start lg:w-[calc(50%-12px)]"
            />
          ))}
        </div>

        <div className="hidden shrink-0 lg:block">
          <ArrowButton direction="right" tone="brand" onClick={() => scroll(1)} />
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-4 lg:hidden">
        <ArrowButton direction="left" tone="plain" onClick={() => scroll(-1)} />
        <ArrowButton direction="right" tone="brand" onClick={() => scroll(1)} />
      </div>

      <div className="mt-8 text-center lg:hidden">
        <Button size="sm">View All</Button>
      </div>
    </section>
  );
}