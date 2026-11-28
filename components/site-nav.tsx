"use client";

import { Dialog } from "@base-ui/react/dialog";
import { cn } from "cn";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { ButtonLink } from "@/components/button-link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { localizedPath, type Locale } from "@/lib/i18n";
import { mainNavigation, routes, siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const copy = getDictionary(locale);
  const navigation = mainNavigation.map((item, index) => ({
    ...item,
    label: copy.nav.main[index],
    href: localizedPath(locale, item.href),
  }));
  const contactHref = localizedPath(locale, routes.contact);

  return (
    <>
      <nav aria-label={copy.nav.ariaMain} className="hidden items-center gap-7 lg:flex">
        {navigation.map((item) => {
          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative py-2 text-sm font-medium transition-colors",
                active ? "text-night" : "text-muted hover:text-night",
                active &&
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-turquoise",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.nav.openMenu}
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center border border-night/20 text-night transition-colors hover:border-turquoise hover:text-deep"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-night/70 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
            <Dialog.Popup className="surface-dark fixed inset-y-0 right-0 z-50 flex w-[min(23rem,88vw)] flex-col border-l border-line-light p-6 text-bone transition-transform duration-200 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-sm font-semibold uppercase tracking-[0.18em] text-bone">
                  {copy.nav.menuTitle}
                </Dialog.Title>
                <Dialog.Close
                  aria-label={copy.nav.closeMenu}
                  className="inline-flex size-10 items-center justify-center border border-line-light text-bone transition-colors hover:border-turquoise hover:text-turquoise"
                >
                  <X className="size-5" aria-hidden="true" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                {copy.nav.menuDescription}
              </Dialog.Description>

              <nav aria-label={copy.nav.ariaMobile} className="mt-10 flex flex-col">
                {navigation.map((item, index) => {
                  const active = isActive(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-baseline justify-between border-b border-line-light py-4 text-xl font-medium tracking-[-0.02em] transition-colors",
                        active
                          ? "text-turquoise"
                          : "text-bone hover:text-turquoise",
                      )}
                    >
                      <span>
                        <span className="mr-3 font-mono text-[0.65rem] text-muted-light">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto space-y-4 pt-10">
                <div className="flex items-center justify-between border-b border-line-light pb-4">
                  <span className="text-xs uppercase tracking-[0.16em] text-muted-light">
                    {copy.nav.switchLabel}
                  </span>
                  <LocaleSwitcher locale={locale} inverse />
                </div>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-sm text-bone/80 transition-colors hover:text-turquoise"
                >
                  {copy.site.contact.whatsappLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <ButtonLink
                  href={contactHref}
                  onClick={() => setOpen(false)}
                  className="w-full"
                >
                  {copy.actions.requestSupport}
                </ButtonLink>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </>
  );
}
