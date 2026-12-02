import { cn } from "cn";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import type { Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

export function ContactChannels({
  locale,
  inverse = false,
}: {
  locale: Locale;
  inverse?: boolean;
}) {
  const copy = getDictionary(locale).site.contact;

  const channels = [
    {
      label: copy.whatsappLabel,
      value: siteConfig.contact.whatsapp,
      href: siteConfig.contact.whatsappHref,
      icon: MessageCircle,
      external: true,
    },
    {
      label: copy.emailLabel,
      value: siteConfig.contact.email,
      href: siteConfig.contact.emailHref,
      icon: Mail,
      external: false,
    },
    {
      label: copy.phoneLabel,
      value: siteConfig.contact.phone,
      href: siteConfig.contact.phoneHref,
      icon: Phone,
      external: false,
    },
  ] as const;

  return (
    <div className="flex flex-col gap-6">
      {channels.map((channel) => {
        const IconComponent = channel.icon;

        return (
          <div key={channel.label} className="flex gap-4">
            <span
              className={cn(
                "mt-0.5 grid size-9 shrink-0 place-items-center border",
                inverse
                  ? "border-line-light text-ice"
                  : "border-line text-primary",
              )}
            >
              <IconComponent className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p
                className={cn(
                  "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
                  inverse ? "text-ice/70" : "text-muted",
                )}
              >
                {channel.label}
              </p>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "mt-1 inline-block break-words text-sm font-medium transition-colors hover:text-accent",
                  inverse ? "text-white" : "text-ice",
                )}
              >
                {channel.value}
              </a>
            </div>
          </div>
        );
      })}

      <div className="flex gap-4">
        <span
          className={cn(
            "mt-0.5 grid size-9 shrink-0 place-items-center border",
            inverse ? "border-line-light text-ice" : "border-line text-primary",
          )}
        >
          <MapPin className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p
            className={cn(
              "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
              inverse ? "text-ice/70" : "text-muted",
            )}
          >
            {copy.locationLabel}
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              inverse ? "text-white" : "text-ice",
            )}
          >
            {copy.location}
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <span
          className={cn(
            "mt-0.5 grid size-9 shrink-0 place-items-center border",
            inverse ? "border-line-light text-ice" : "border-line text-primary",
          )}
        >
          <Clock className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p
            className={cn(
              "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
              inverse ? "text-ice/70" : "text-muted",
            )}
          >
            {copy.scheduleLabel}
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              inverse ? "text-white" : "text-ice",
            )}
          >
            {copy.schedule}
          </p>
        </div>
      </div>
    </div>
  );
}
