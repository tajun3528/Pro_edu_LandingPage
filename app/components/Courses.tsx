import Button from "./Button";
import CourseCard from "./CourseCard";
import SectionHeader from "./SectionHeader";

const desc =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id.";

const courses = [
  { image: "/courses/ui-ux.png", title: "Fundamentals of UI/UX Design", description: desc, price: "$99" },
  { image: "/courses/javascript.png", title: "JavaScript Basic to Advanced", description: desc, price: "$99" },
  { image: "/courses/fullstack.png", title: "Fullstack Web Development", description: desc, price: "$99" },
  { image: "/courses/digital-marketing.png", title: "Digital Marketing", description: desc, price: "$99" },
  { image: "/courses/photography.png", title: "Photography Basic Rules", description: desc, price: "$99" },
  { image: "/courses/motion-graphics.png", title: "Motion Graphics", description: desc, price: "$99" },
];

export default function Courses() {
  return (
    <section id="courses" className="container-x py-16">
      <SectionHeader
        title="Discover Our Popular Courses"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque dui mi, bibendum eu erat id."
      />

      <div className="mt-12 grid gap-x-12 gap-y-8 lg:grid-cols-2">
        {courses.map((course) => (
          <CourseCard key={course.title} {...course} />
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button size="sm">
          <span className="hidden lg:inline">Show More Courses</span>
          <span className="lg:hidden">View All</span>
        </Button>
      </div>
    </section>
  );
}