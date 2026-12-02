"use client";

import { RefreshCw } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { ButtonLink } from "@/components/button-link";
import { localizedPath, resolveLocale } from "@/lib/i18n";
import { routes } from "@/lib/site";
import { getDictionary } from "@/lib/translations";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const pathname = usePathname();
  const locale = resolveLocale(pathname.split("/")[1]);
  const copy = getDictionary(locale);

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="surface-dark flex flex-1 items-center" role="alert">
      <div className="container-shell py-20 lg:py-28">
        <span className="eyebrow text-ice">{copy.error.eyebrow}</span>
        <h1 className="mt-7 max-w-2xl text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-white sm:text-5xl">
          {copy.error.title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-7 text-ice/80">
          {copy.error.description}
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-accent px-6 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 active:bg-accent/90"
          >
            {copy.actions.retry}
            <RefreshCw className="size-4" aria-hidden="true" />
          </button>
          <ButtonLink
            href={localizedPath(locale, routes.home)}
            variant="inverse"
            size="lg"
          >
            {copy.actions.backHome}
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
