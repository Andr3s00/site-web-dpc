import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/logo";
import { localizedPath, type Locale } from "@/lib/i18n";
import { footerNavigation, siteConfig, socialLinks } from "@/lib/site";
import { getCopyrightYear } from "@/lib/time";
import { getDictionary } from "@/lib/translations";

export async function SiteFooter({ locale }: { locale: Locale }) {
  const year = await getCopyrightYear();
  const copy = getDictionary(locale);
  const activeSocialLinks = socialLinks.filter((link) => link.href !== null);

  return (
    <footer className="surface-dark mt-auto border-t border-line-light text-bone">
      <div className="container-shell py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo locale={locale} inverse />
            <p className="mt-6 text-sm leading-6 text-bone/65">
              {copy.site.footerDescription}
            </p>
            <a
              href={siteConfig.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 border-b border-turquoise/60 pb-1 text-sm font-medium text-bone transition-colors hover:text-turquoise"
            >
              {copy.site.externalStore}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          <nav aria-label={copy.nav.ariaFooter}>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
              {copy.site.footerSiteLabel}
            </h2>
            <ul className="mt-5 space-y-3">
              {footerNavigation.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={localizedPath(locale, item.href)}
                    className="text-sm text-bone/70 transition-colors hover:text-bone"
                  >
                    {copy.nav.footer[index]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-turquoise">
              {copy.site.footerContactLabel}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-bone/70">
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="transition-colors hover:text-bone"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors hover:text-bone"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li>{copy.site.contact.location}</li>
              <li>{copy.site.contact.schedule}</li>
            </ul>

            {activeSocialLinks.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-4">
                {activeSocialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-bone/70 transition-colors hover:text-turquoise"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line-light pt-6 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. {copy.site.copyright}
          </p>
          <p>{copy.site.contactPending}</p>
        </div>
      </div>
    </footer>
  );
}
