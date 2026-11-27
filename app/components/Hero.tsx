import { useState } from "react";
import ArrowButton from "./ArrowButton";
import Button from "./Button";

const slides = [
  {
    image: "/hero-1.jpg",
    title: "Get Started Digital Learning",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus.",
  },
  {
    image: "/hero-2.jpg",
    title: "Get Started Digital Learning",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id, ultricies semper metus.",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section id="home" className="relative">
      <img
        src={slide.image}
        alt=""
        className="h-72 w-full bg-gray-300 object-cover md:h-96 lg:h-[30rem]"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 px-14 text-center text-white">
        <h1 className="max-w-xl text-3xl font-semibold md:text-5xl">
          {slide.title}
        </h1>
        <p className="mt-4 max-w-xl text-xs text-gray-200 md:text-sm">
          {slide.text}
        </p>
        <Button className="mt-6">Get Started</Button>
      </div>

      <ArrowButton
        direction="left"
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 md:left-6"
      />
      <ArrowButton
        direction="right"
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 md:right-6"
      />
    </section>
  );
}