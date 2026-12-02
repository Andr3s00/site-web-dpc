import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes, siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

/** Cierre de conversión: iluminación azul eléctrica, acentos naranjas y HUD. */
export function FinalCta({ locale }: { locale: Locale }) {
  const copy = getDictionary(locale);
  const labels = copy.home.finalCta;

  const channels = [
    {
      label: copy.site.contact.whatsappLabel,
      value: siteConfig.contact.whatsapp,
      href: siteConfig.contact.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: copy.site.contact.emailLabel,
      value: siteConfig.contact.email,
      href: siteConfig.contact.emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: copy.site.contact.phoneLabel,
      value: siteConfig.contact.phone,
      href: siteConfig.contact.phoneHref,
      icon: Phone,
      external: false,
    },
  ] as const;

  return (
    <section
      className="surface-dark relative overflow-hidden border-t border-line-light/60 text-ice"
      aria-labelledby="final-cta-title"
    >
      <div className="spatial-grid spatial-grid-inverse pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-accent absolute -left-40 top-1/3 size-[34rem] opacity-50"
      />
      <div
        aria-hidden="true"
        className="spatial-glow spatial-glow-cyan glow-pulse absolute -right-40 -top-48 size-[40rem] opacity-70"
      />
      <div
        aria-hidden="true"
        className="spatial-ring spatial-ring-inverse ring-spin absolute -bottom-56 -left-24 size-[36rem] opacity-40"
      />
      <div
        aria-hidden="true"
        className="starfield pointer-events-none absolute inset-0 opacity-40"
      />
      <div
        aria-hidden="true"
        className="spatial-scanline energy-flow pointer-events-none absolute inset-x-0 top-0 h-px"
      />

      <div className="container-shell relative grid gap-14 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20 lg:py-28">
        <div>
          <span className="eyebrow text-cyan">{labels.eyebrow}</span>
          <h2
            id="final-cta-title"
            className="text-glow mt-7 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-ice sm:text-5xl lg:text-[3.25rem]"
          >
            {labels.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-ice/80 sm:text-lg">
            {labels.description}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href={localizedPath(locale, routes.support)}
              variant="accent"
              size="lg"
            >
              {copy.actions.requestSupport}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={localizedPath(locale, routes.contact)}
              variant="outline"
              size="lg"
            >
              {copy.actions.contactUs}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>

          <div className="mt-12 flex items-center gap-3 border-t border-line-light/60 pt-6 font-mono text-[0.6rem] uppercase tracking-[0.24em] text-cyan/70">
            <span className="hud-pulse hud-dot" />
            DPC // SISTEMA LISTO
          </div>
        </div>

        <div className="hud-panel hud-corners relative p-6 sm:p-8">
          <span className="hud-corner-tr" />
          <span className="hud-corner-bl" />
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-cyan">
              {labels.channelsLabel}
            </p>
            <span className="hud-pulse hud-dot hud-dot--accent" />
          </div>
          <ul className="mt-6 flex flex-col gap-4">
            {channels.map((channel) => {
              const IconComponent = channel.icon;

              return (
                <li
                  key={channel.label}
                  className="flex items-center gap-4 border-b border-line-light/60 pb-4 last:border-0 last:pb-0"
                >
                  <span className="grid size-9 shrink-0 place-items-center border border-cyan/35 text-cyan">
                    <IconComponent className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-ice/60">
                      {channel.label}
                    </p>
                    <a
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="mt-1 block truncate text-sm font-medium text-ice transition-colors hover:text-cyan"
                    >
                      {channel.value}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <a
            href={siteConfig.storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-energy transition-colors hover:text-ice"
          >
            {copy.actions.externalStore}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
