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
    href: item.external ? item.href : localizedPath(locale, item.href),
  }));
  const contactHref = localizedPath(locale, routes.contact);

  return (
    <>
      <nav
        aria-label={copy.nav.ariaMain}
        className="hidden shrink-0 items-center gap-5 whitespace-nowrap lg:flex xl:gap-6"
      >
        {navigation.map((item) => {
          if (item.external) {
            return (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 py-2 text-sm font-medium text-ice/70 transition-colors hover:text-cyan"
              >
                {item.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            );
          }

          const active = isActive(pathname, item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative shrink-0 py-2 text-sm font-medium transition-colors",
                active ? "text-cyan" : "text-ice/70 hover:text-cyan",
                active &&
                  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-cyan after:shadow-[0_0_10px_rgba(0,217,255,0.8)]",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="shrink-0 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={copy.nav.openMenu}
          aria-expanded={open}
          className="inline-flex size-10 items-center justify-center border border-cyan/40 text-cyan transition-colors hover:border-cyan hover:bg-cyan/10 active:bg-cyan/15"
        >
          <Menu className="size-5" aria-hidden="true" />
        </button>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-space/85 backdrop-blur-sm transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
            <Dialog.Popup className="surface-dark fixed inset-y-0 right-0 z-50 flex w-[min(23rem,88vw)] flex-col overflow-y-auto overscroll-contain border-l border-cyan/30 p-6 text-ice transition-transform duration-200 data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full">
              <div className="flex items-center justify-between">
                <Dialog.Title className="font-mono text-sm font-semibold uppercase tracking-[0.22em] text-cyan">
                  {copy.nav.menuTitle}
                </Dialog.Title>
                <Dialog.Close
                  aria-label={copy.nav.closeMenu}
                  className="inline-flex size-10 items-center justify-center border border-line-light text-ice transition-colors hover:border-cyan hover:text-cyan active:bg-white/5"
                >
                  <X className="size-5" aria-hidden="true" />
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">
                {copy.nav.menuDescription}
              </Dialog.Description>

              <nav aria-label={copy.nav.ariaMobile} className="mt-10 flex flex-col">
                {navigation.map((item, index) => {
                  const active = !item.external && isActive(pathname, item.href);
                  const content = (
                    <>
                      <span>
                        <span className="mr-3 font-mono text-[0.65rem] tabular-nums text-cyan/60">
                          0{index + 1}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </>
                  );
                  const baseClass =
                    "flex items-baseline justify-between border-b border-line-light py-4 text-xl font-medium tracking-[-0.02em] transition-colors";
                  const stateClass = active
                    ? "text-cyan"
                    : "text-ice hover:text-cyan";

                  return item.external ? (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className={cn(baseClass, stateClass)}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(baseClass, stateClass)}
                    >
                      {content}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto flex flex-col gap-4 pt-10">
                <div className="flex items-center justify-between border-b border-line-light pb-4">
                  <span className="text-xs uppercase tracking-[0.16em] text-cyan/70">
                    {copy.nav.switchLabel}
                  </span>
                  <LocaleSwitcher locale={locale} inverse />
                </div>
                <a
                  href={siteConfig.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between text-sm text-ice transition-colors hover:text-energy"
                >
                  {copy.site.contact.whatsappLabel}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <ButtonLink
                  href={contactHref}
                  onClick={() => setOpen(false)}
                  variant="accent"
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
