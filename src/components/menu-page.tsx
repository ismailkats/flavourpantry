import { Link } from "@tanstack/react-router";
import { ArrowLeft, MessageCircle } from "lucide-react";

import type { MenuSection } from "@/lib/menu-data";
import { MenuCrossNavigation, orderLink, SiteFooter, SiteHeader } from "@/components/site-shell";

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
  activeMenu,
  showBackLink = true,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: MenuSection[];
  featuredMobileIndex?: number;
  activeMenu: "sweet" | "savoury";
  showBackLink?: boolean;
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
            <MenuCrossNavigation active={activeMenu} />
            {showBackLink && (
              <Link to="/" className="btn-outline mt-7">
                <ArrowLeft className="h-4 w-4" />
                Back to home
              </Link>
            )}
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {sections.map((section, index) => <MenuCard key={section.title} section={section} fullWidthMobile={index === featuredMobileIndex} />)}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
