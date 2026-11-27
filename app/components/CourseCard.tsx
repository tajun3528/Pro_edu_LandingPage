type CourseCardProps = {
  image: string;
  title: string;
  description: string;
  price: string;
};

export default function CourseCard({
  image,
  title,
  description,
  price,
}: CourseCardProps) {
  return (
    <article className="flex flex-col gap-4 sm:flex-row">
      <img
        src={image}
        alt={title}
        className="h-44 w-full shrink-0 rounded-md bg-gray-200 object-cover sm:h-28 sm:w-40"
      />
      <div>
        <h3 className="text-sm font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-xs leading-relaxed text-gray-500">
          {description}
        </p>
        <a
          href="#"
          className="mt-2 inline-block text-xs font-medium text-brand hover:underline"
        >
          Price: {price}
        </a>
      </div>
    </article>
  );
}