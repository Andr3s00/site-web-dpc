import { cn } from "cn";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { siteConfig } from "@/lib/site";

const channels = [
  {
    label: "WhatsApp",
    value: siteConfig.contact.whatsapp,
    href: siteConfig.contact.whatsappHref,
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Correo electrónico",
    value: siteConfig.contact.email,
    href: siteConfig.contact.emailHref,
    icon: Mail,
    external: false,
  },
  {
    label: "Teléfono",
    value: siteConfig.contact.phone,
    href: siteConfig.contact.phoneHref,
    icon: Phone,
    external: false,
  },
] as const;

export function ContactChannels({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className="space-y-6">
      {channels.map((channel) => {
        const IconComponent = channel.icon;

        return (
          <div key={channel.label} className="flex gap-4">
            <span
              className={cn(
                "mt-0.5 grid size-9 shrink-0 place-items-center border",
                inverse ? "border-line-light text-turquoise" : "border-night/20 text-deep",
              )}
            >
              <IconComponent className="size-4" aria-hidden="true" />
            </span>
            <div>
              <p
                className={cn(
                  "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
                  inverse ? "text-muted-light" : "text-muted",
                )}
              >
                {channel.label}
              </p>
              <a
                href={channel.href}
                target={channel.external ? "_blank" : undefined}
                rel={channel.external ? "noopener noreferrer" : undefined}
                className={cn(
                  "mt-1 inline-block text-sm font-medium transition-colors hover:text-turquoise",
                  inverse ? "text-bone" : "text-night",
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
            inverse ? "border-line-light text-turquoise" : "border-night/20 text-deep",
          )}
        >
          <MapPin className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p
            className={cn(
              "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
              inverse ? "text-muted-light" : "text-muted",
            )}
          >
            Ubicación
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              inverse ? "text-bone" : "text-night",
            )}
          >
            {siteConfig.contact.location}
          </p>
        </div>
      </div>

      <div className="flex gap-4">
        <span
          className={cn(
            "mt-0.5 grid size-9 shrink-0 place-items-center border",
            inverse ? "border-line-light text-turquoise" : "border-night/20 text-deep",
          )}
        >
          <Clock className="size-4" aria-hidden="true" />
        </span>
        <div>
          <p
            className={cn(
              "text-[0.65rem] font-semibold uppercase tracking-[0.16em]",
              inverse ? "text-muted-light" : "text-muted",
            )}
          >
            Horario
          </p>
          <p
            className={cn(
              "mt-1 text-sm font-medium",
              inverse ? "text-bone" : "text-night",
            )}
          >
            {siteConfig.contact.schedule}
          </p>
        </div>
      </div>
    </div>
  );
}
