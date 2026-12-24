import { Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";

import type { MenuPlatter, MenuSection } from "@/lib/menu-data";
import { orderLink, SiteFooter, SiteHeader, waLink } from "@/components/site-shell";

function MenuCard({ section, fullWidthMobile = false }: { section: MenuSection; fullWidthMobile?: boolean }) {
  return (
    <article className={`menu-card flex min-w-0 flex-col ${fullWidthMobile ? "col-span-2 sm:col-span-1" : ""}`}>
      <img src={section.image} alt={section.alt} width={section.width} height={section.height} className="h-36 w-full object-cover sm:h-44 md:h-56" loading="lazy" decoding="async" />
      <div className="flex flex-1 flex-col p-3 sm:p-5 md:p-6">
        <h2 className="font-display text-xl font-bold">{section.title}</h2>
        {section.description && <p className="mt-2 text-sm text-muted-foreground">{section.description}</p>}
        {section.note && <p className="mt-2 text-sm text-muted-foreground italic">{section.note}</p>}
        <div className="mt-4 flex-1">
          {section.items.map((item) => (
            <div key={item.name} className="price-row">
              <span className="min-w-0 break-words text-xs sm:text-sm">{item.name}</span>
              <span className="max-w-[48%] text-right text-xs font-semibold text-primary sm:text-sm">{item.price}</span>
            </div>
          ))}
        </div>
        <a href={orderLink(section.title)} target="_blank" rel="noreferrer" className="btn-outline mt-5 w-full !py-2.5 text-sm">
          <MessageCircle className="h-4 w-4" />
          Order on WhatsApp
        </a>
      </div>
    </article>
  );
}

export function MenuPage({
  eyebrow,
  title,
  intro,
  sections,
  featuredMobileIndex,
  platters,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: MenuSection[];
  featuredMobileIndex?: number;
  platters?: MenuPlatter[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-blush py-14 text-center md:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <p className="section-eyebrow">{eyebrow}</p>
            <h1 className="font-display mt-3 text-4xl font-bold md:text-5xl">{title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">{intro}</p>
            <Link to="/" className="btn-outline mt-7">
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => <MenuCard key={section.title} section={section} fullWidthMobile={index === featuredMobileIndex} />)}
          </div>
        </section>
        {platters && (
          <section aria-labelledby="savoury-platter-heading" className="bg-blush py-14 md:py-20">
            <div className="mx-auto max-w-6xl px-4">
              <div className="text-center">
                <p className="section-eyebrow">Fresh for sharing</p>
                <h2 id="savoury-platter-heading" className="font-display mt-2 text-3xl font-bold md:text-4xl">Savoury Platters</h2>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-6">
                {platters.map((platter) => (
                  <article key={platter.name} className="menu-card flex min-w-0 flex-col p-3 sm:p-5 md:p-6">
                    <h3 className="font-display text-base font-bold sm:text-xl">{platter.name}</h3>
                    <p className="font-display mt-3 text-2xl font-bold text-primary sm:text-3xl">{platter.price}</p>
                    <a
                      href={waLink(`Hi Flavour Pantry! I'd like to order the ${platter.name} platter for ${platter.price}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline mt-4 w-full !px-2 !py-2.5 text-center text-xs sm:text-sm"
                    >
                      Order on WhatsApp
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}