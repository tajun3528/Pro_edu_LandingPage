import SocialIcon from "./SocialIcon";

const links = ["Privacy Policy", "Terms & Conditions", "Help Center"];
const socials = ["facebook", "instagram", "linkedin", "twitter"] as const;

export default function Footer() {
  return (
    <footer id="contact" className="bg-footer py-12 text-center">
      <div className="container-x">
        <p className="text-xl font-bold text-white">Pro Edu</p>

        <p className="mx-auto mt-4 max-w-sm text-xs leading-relaxed text-gray-400">
          Office 12, Sample Street, Your City
          <br />
          +1 234 567 890 · hello@proedu.com
        </p>

        <nav className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-gray-400">
          {links.map((l) => (
            <a key={l} href="#" className="hover:text-white">
              {l}
            </a>
          ))}
        </nav>

        <div className="mt-6 flex justify-center gap-4">
          {socials.map((s) => (
            <a
              key={s}
              href="#"
              aria-label={s}
              className="text-gray-400 hover:text-white"
            >
              <SocialIcon name={s} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}