import Button from "./Button";

export default function CtaBanner() {
  return (
    <section className="container-x py-12">
      <div className="flex flex-col items-start justify-between gap-6 rounded-lg bg-brand px-8 py-10 text-white md:flex-row md:items-center md:px-12">
        <div className="max-w-md">
          <h2 className="text-2xl font-semibold">Ready to join?</h2>
          <p className="mt-2 text-xs leading-relaxed text-white/90">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            dui mi, bibendum eu erat id, ultricies semper metus.
          </p>
        </div>
        <Button variant="secondary">Register now</Button>
      </div>
    </section>
  );
}