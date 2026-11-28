import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Icon } from "@/components/icon";
import { localizedPath, type Locale } from "@/lib/i18n";
import type { Service } from "@/lib/services";
import { routes } from "@/lib/site";

export function ServiceRow({
  service,
  index,
  locale,
  className,
}: {
  service: Service;
  index: number;
  locale: Locale;
  className?: string;
}) {
  return (
    <Link
      href={localizedPath(locale, `${routes.services}/${service.slug}`)}
      className={cn(
        "group grid gap-4 border-t border-line py-7 transition-colors hover:border-turquoise md:grid-cols-[3rem_1fr_auto] md:gap-8",
        className,
      )}
    >
      <span className="font-mono text-xs text-deep/60">
        {String(index).padStart(2, "0")}
      </span>

      <div>
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center border border-night/20 text-deep transition-colors group-hover:border-turquoise group-hover:text-turquoise">
            <Icon name={service.icon} className="size-4" />
          </span>
          <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">
            {service.category}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-night sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          {service.shortDescription}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-deep transition-colors group-hover:text-turquoise">
          Ver detalle
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>

      <ArrowUpRight
        className="hidden size-5 text-deep/30 transition-colors group-hover:text-turquoise md:block"
        aria-hidden="true"
      />
    </Link>
  );
}
