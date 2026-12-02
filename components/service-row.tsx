import { cn } from "cn";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Icon } from "@/components/icon";
import { localizedPath, type Locale } from "@/lib/i18n";
import { routes } from "@/lib/site";
import { getDictionary, type LocalizedService } from "@/lib/translations";

export function ServiceRow({
  service,
  index,
  locale,
  className,
}: {
  service: LocalizedService;
  index: number;
  locale: Locale;
  className?: string;
}) {
  const copy = getDictionary(locale);

  return (
    <Link
      href={localizedPath(locale, `${routes.services}/${service.slug}`)}
      className={cn(
        "group grid gap-5 border-t border-line py-7 transition-colors duration-200 hover:border-cyan md:grid-cols-[3rem_minmax(0,1fr)] md:gap-8",
        className,
      )}
    >
      <span className="font-mono text-xs tabular-nums text-cyan">
        {String(index).padStart(2, "0")}
      </span>

      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center border border-line text-cyan transition-colors group-hover:border-cyan group-hover:bg-cyan/10">
            <Icon name={service.icon} className="size-4" />
          </span>
          <span className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
            {service.category}
          </span>
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-[-0.025em] text-ice sm:text-2xl">
          {service.title}
        </h3>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
          {service.shortDescription}
        </p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors group-hover:text-cyan">
          {copy.actions.seeDetail}
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
