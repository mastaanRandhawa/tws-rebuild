import Link from "next/link";
import { Container } from "./ui";
import { Mail, Phone, Pin } from "./icons";
import { site, offices, products, services, sectors } from "@/lib/site";

const company = [
  { label: "About", href: "/about-us-2/" },
  { label: "Careers", href: "/careers/" },
  { label: "Alliances", href: "/alliances/" },
  { label: "Security", href: "/security-practices/" },
  { label: "Blogs", href: "/blogs/" },
  { label: "Media", href: "/media/" },
  { label: "Case Studies", href: "/case-study/" },
  { label: "Contact", href: "/contact-us/" },
];

const legal = [
  { label: "Terms of Service", href: "/terms-of-service/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Cookies", href: "/cookies/" },
];

function Column({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-eyebrow mb-4 text-accent">{title}</p>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="link-sweep inline-block text-base text-paper/80 transition-colors duration-300 hover:text-accent"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink-deep text-paper">
      <Container>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-4 md:py-20">
          <Column
            title="Platform"
            links={products.map((p) => ({ label: p.name, href: `/${p.slug}/` }))}
          />
          <Column
            title="Services"
            links={services.map((s) => ({ label: s.name, href: s.path }))}
          />
          <Column
            title="Sectors"
            links={sectors.map((s) => ({ label: s.name, href: s.path }))}
          />
          <Column title="Company" links={company} />
        </div>

        <div className="grid gap-8 border-t border-line-dark py-12 md:grid-cols-4">
          {offices.map((o) => (
            <div key={o.city}>
              <p className="text-eyebrow mb-2 text-accent">{o.region}</p>
              <p className="flex items-center gap-2 text-base text-paper/80">
                <Pin size={15} className="shrink-0 text-accent" />
                {o.city}
              </p>
              <a
                href={`tel:${o.phone.replace(/[^+\d]/g, "")}`}
                className="mt-0.5 flex items-center gap-2 text-base text-paper/60 transition-colors hover:text-accent"
              >
                <Phone size={15} className="shrink-0" />
                {o.phone}
              </a>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-6 border-t border-line-dark py-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-2 text-base text-paper/60 transition-colors hover:text-accent"
            >
              <Mail size={15} className="shrink-0" />
              {site.email}
            </a>
            <a
              href={`mailto:${site.support}`}
              className="flex items-center gap-2 text-base text-paper/60 transition-colors hover:text-accent"
            >
              <Mail size={15} className="shrink-0" />
              {site.support}
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {legal.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="link-sweep inline-block text-base text-paper/60 transition-colors duration-300 hover:text-accent"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-line-dark py-6">
          <p className="text-base text-paper/60">
            &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
