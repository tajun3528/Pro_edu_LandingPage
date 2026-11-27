import Button from "./Button";
import StatCounter from "./StatCounter";

export default function About() {
  return (
    <section id="about" className="container-x py-12">
      <div className="grid overflow-hidden rounded-lg bg-sky-50 lg:grid-cols-[2fr_3fr]">
        <img
          src="/about.png"
          alt="Student working on a laptop"
          className="h-72 w-full bg-gray-200 object-cover lg:h-full"
        />

        <div className="p-6 md:p-10">
          <h2 className="text-2xl font-semibold text-ink">
            Explore The eLearning Institute
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            dui mi, bibendum eu erat id, ultricies semper metus. Nunc dapibus
            laoreet dolor nec imperdiet.
          </p>
          <p className="mt-3 text-xs leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            dui mi, bibendum eu erat id.
          </p>

          <div className="mt-8 flex gap-8 md:gap-12">
            <StatCounter value="3.2K+" label="Students" />
            <StatCounter value="600+" label="Experts" />
            <StatCounter value="1K+" label="Ratings" />
          </div>

          <Button size="sm" className="mt-8">
            Read More
          </Button>
        </div>
      </div>
    </section>
  );
}