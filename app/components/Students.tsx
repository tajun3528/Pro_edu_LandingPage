import Button from "./Button";
import SectionHeader from "./SectionHeader";
import StudentCard from "./StudentCard";

const students = [
  { photo: "/students/s1.png", name: "Daniel Wheeler", role: "Web Designer" },
  { photo: "/students/s2.png", name: "Jennifer Smith", role: "UI Designer" },
  { photo: "/students/s3.png", name: "Roman Newton", role: "Developer" },
  { photo: "/students/s4.png", name: "Zoey Sims", role: "Marketer" },
];

export default function Students() {
  return (
    <section className="container-x py-16">
      <SectionHeader
        title="Meet Our Successful Students"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {students.map((s) => (
          <StudentCard key={s.name} {...s} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button size="sm">View All</Button>
      </div>
    </section>
  );
}