type StudentCardProps = {
  photo: string;
  name: string;
  role: string;
};

export default function StudentCard({ photo, name, role }: StudentCardProps) {
  return (
    <article>
      <img
        src={photo}
        alt={name}
        className="aspect-3/4 w-full rounded-md bg-gray-200 object-cover"
      />
      <h3 className="mt-3 text-sm font-semibold text-ink">{name}</h3>
      <p className="text-xs text-gray-500">{role}</p>
    </article>
  );
}