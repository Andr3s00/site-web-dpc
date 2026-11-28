import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { resolveLocale } from "@/lib/i18n";

export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = resolveLocale(rawLocale);

  return (
    <>
      <SiteHeader locale={locale} />
      <div id="contenido" className="flex flex-1 flex-col">
        {children}
      </div>
      <SiteFooter locale={locale} />
    </>
  );
}
