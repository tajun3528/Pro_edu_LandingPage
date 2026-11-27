const logos = [
  { name: "Coursera", src: "/logos/coursera.png" },
  { name: "Udemy", src: "/logos/udemy.png" },
  { name: "FedEx", src: "/logos/fedex.png" },
  { name: "Education", src: "/logos/education.png" },
  { name: "Indeed", src: "/logos/indeed.png" },
];

export default function Companies() {
  return (
    <section className="container-x hidden py-16 md:block">
      <h2 className="text-center text-2xl font-semibold text-ink">
        Trusted by over 800+ companies
      </h2>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {logos.map((logo) => (
          <img key={logo.name} src={logo.src} alt={logo.name} className="h-7 w-auto" />
        ))}
      </div>
    </section>
  );
}