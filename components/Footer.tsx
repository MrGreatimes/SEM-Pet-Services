import Image from "next/image";
import Link from "next/link";
import { neighborhoods } from "@/lib/neighborhoods";
import { socialLinks } from "@/lib/social";
import { brandIcons } from "@/lib/brandIcons";
import { phoneDisplay, phoneHref } from "@/lib/phone";
import { bookingUrl } from "@/lib/booking";
import { localePath, type Lang } from "@/lib/i18n";

const text = {
  en: {
    serving: "Serving Seattle neighborhoods:",
    // Credentials (licensed/bonded/insured, first aid, background check) removed from the
    // footer 2026-11-21 (owner request); they stay elsewhere on the site.
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    nav: "Footer",
    links: ["Home", "Services", "My Mission", "Rates & Policies", "Contact Me"],
    book: "Book a Meet & Greet",
    newTab: " (opens in a new tab)",
    follow: "Strol on social media",
    on: (name: string) => `Strol on ${name} (opens in a new tab)`,
  },
  es: {
    serving: "Barrios de Seattle donde trabajo:",
    rights: "Todos los derechos reservados.",
    privacy: "Política de privacidad",
    nav: "Pie de página",
    links: ["Inicio", "Servicios", "Mi misión", "Tarifas y políticas", "Contacto"],
    book: "Agendar cita para conocernos",
    newTab: " (se abre en una pestaña nueva)",
    follow: "Strol en redes sociales",
    on: (name: string) => `Strol en ${name} (se abre en una pestaña nueva)`,
  },
};

// `onHome`: the homepage passes it so section links are plain #anchors there (like the header).
export default function Footer({ lang = "en", onHome = false }: { lang?: Lang; onHome?: boolean }) {
  const year = new Date().getFullYear();
  const t = text[lang];
  const home = localePath(lang, "/");
  const section = (id: string) => (onHome ? `#${id}` : `${home}#${id}`);
  // Home, the header menu's four links, then the booking page (owner's choice 2026-11-21).
  // Home matches the header logo: #top on the homepage, the language's homepage elsewhere.
  const hrefs = [onHome ? "#top" : home, section("services"), section("mission"), localePath(lang, "/rates"), section("contact")];

  // One centered column at every width (owner request 2026-11-21), top to bottom:
  // Strol icon, "Strol Pet Services", "Seattle, Washington", business phone (just the number, owner request 2026-11-21; Google Voice,
  // lib/phone.ts), social icons (lib/social.ts, brand logos from lib/brandIcons.ts, new tab;
  // icon-only with an aria-label and a title tooltip each), neighborhoods (partly for local
  // SEO), site links (Home, header's four, Book a Meet & Greet; all white), Privacy Policy, and the copyright line at the very bottom.
  return (
    <footer className="bg-[#2B2E33] text-[#FAF6EC] pt-5 pb-8 border-t border-white/10">
      {/* Above 860px (owner request 2026-11-21, modeled on a competitor's wide footer): three
          columns, name/city/phone/socials left-aligned on the left, the icon in the middle, the
          links on the right; bottom row (owner request 2026-11-21): copyright bottom left,
          neighborhoods centered (center-aligned), Privacy Policy bottom right, all sitting on the bottom line.
          Grid areas place them, so the source order (the phone order) stays the same. */}
      <div className="mx-auto max-w-site px-6 text-[0.9rem] flex flex-col items-center text-center min-[861px]:grid min-[861px]:grid-cols-[repeat(3,minmax(0,1fr))] min-[861px]:items-start min-[861px]:gap-x-10 min-[861px]:[grid-template-areas:'contact_logo_nav'_'copy_hoods_privacy']">
        {/* The Strol favicon (leash "S"; public/images/footer-icon.png is a copy of app/icon.png,
            keep them in sync). Decorative: the name is right below it. */}
        {/* 77px (20% larger than the original 64px), close to the footer's top edge and with more
            room above the name (owner request 2026-11-21). */}
        <Image src="/images/footer-icon.png" alt="" width={77} height={77} className="h-[77px] w-[77px] min-[861px]:[grid-area:logo] min-[861px]:justify-self-center" />
        <div className="flex flex-col items-center min-[861px]:[grid-area:contact] min-[861px]:items-start min-[861px]:text-left min-[861px]:justify-self-start">
        <p className="mt-4 min-[861px]:mt-0 font-body font-bold text-[1.15rem] tracking-[0.05em] text-[#FAF6EC]">Strol Pet Services</p>
        <p className="text-[#FAF6EC]/70">Seattle, Washington</p>
        <p className="mt-1">
          <a href={phoneHref} className="text-[#FAF6EC] hover:underline whitespace-nowrap">
            {phoneDisplay}
          </a>
        </p>
        <ul className="mt-3 flex flex-wrap items-center justify-center min-[861px]:justify-start gap-2" aria-label={t.follow}>
          {socialLinks.filter((s) => s.footer).map(({ name, url, icon }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener"
                aria-label={t.on(name)}
                title={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF6EC]/30 text-[#FAF6EC] transition-colors hover:bg-[#FAF6EC]/10 hover:border-[#FAF6EC]/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d={brandIcons[icon]} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
        </div>
        <p className="text-[#FAF6EC]/70 text-[0.85rem] mt-6 min-[861px]:mt-8 max-w-[720px] min-[861px]:[grid-area:hoods] min-[861px]:justify-self-center min-[861px]:self-end">
          <span className="font-semibold text-[#FAF6EC]">{t.serving}</span> {neighborhoods.join(", ")}
        </p>
        <nav aria-label={t.nav} className="mt-5 min-[861px]:mt-0 min-[861px]:[grid-area:nav] min-[861px]:justify-self-end">
          {/* Two columns, filled top to bottom (Home, Services, My Mission | Rates & Policies,
              Contact Me, Book a Meet & Greet), each column center-aligned
              (owner request 2026-11-21). */}
          <ul className="grid grid-flow-col grid-rows-[repeat(3,auto)] gap-x-10 max-[440px]:gap-x-6 min-[861px]:max-[1100px]:gap-x-6 gap-y-2 text-center">
            {t.links.map((label, i) => (
              <li key={label}>
                <Link href={hrefs[i]} className="text-[#FAF6EC] hover:underline">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a href={bookingUrl} target="_blank" rel="noopener" className="text-[#FAF6EC] hover:underline">
                {t.book}
                <span className="sr-only">{t.newTab}</span>
              </a>
            </li>
          </ul>
        </nav>
        <Link href={localePath(lang, "/privacy")} className="mt-4 text-[#FAF6EC] hover:underline min-[861px]:[grid-area:privacy] min-[861px]:justify-self-end min-[861px]:self-end">
          {t.privacy}
        </Link>
        <p className="mt-4 text-[#FAF6EC]/70 text-[0.85rem] min-[861px]:[grid-area:copy] min-[861px]:justify-self-start min-[861px]:self-end min-[861px]:text-left">
          &copy; {year} Strol Pet Services. {t.rights}
        </p>
      </div>
    </footer>
  );
}
