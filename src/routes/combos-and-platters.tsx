import { createFileRoute } from "@tanstack/react-router";
import { Check, MessageCircle } from "lucide-react";

import comboCollage from "@/assets/combo-party-collage.webp";
import { MenuCrossNavigation, OrderingPolicies, SiteFooter, SiteHeader, waLink } from "@/components/site-shell";
import { savouryPlatters } from "@/lib/menu-data";

export const Route = createFileRoute("/combos-and-platters")({
  head: () => ({
    meta: [
      { title: "Celebration Combos & Platters | Flavour Pantry GQ" },
      { name: "description", content: "Explore Flavour Pantry GQ's celebration combos and halaal savoury platters, prepared fresh in Malabar, Gqeberha." },
      { property: "og:title", content: "Celebration Combos & Platters | Flavour Pantry GQ" },
      { property: "og:description", content: "Celebration cake and savoury combos, plus six sharing platters with clear item counts and prices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CombosAndPlattersPage,
});

const combos = [
  {
    name: "Celebration Combo 1",
    total: "180 savoury pieces",
    price: "R2,850",
    items: ["36 Samoosas", "36 Pies", "24 Pizzas", "24 Quiche", "36 Spring Rolls", "24 Half-moons"],
  },
  {
    name: "Celebration Combo 2",
    total: "300 savoury pieces",
    price: "R3,500",
    items: ["50 Samoosas", "50 Pies", "50 Pizzas", "50 Quiche", "50 Spring Rolls", "50 Half-moons"],
  },
];

const comboIncludes = ["Main celebration cake", "12 matching cupcakes", "100 fancies"];

function CombosAndPlattersPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-blush py-12 md:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:gap-12">
            <div>
              <p className="section-eyebrow">Sweet meets savoury</p>
              <h1 className="font-display mt-3 text-4xl font-bold md:text-5xl">Celebration Combos &amp; Platters</h1>
              <p className="mt-4 max-w-xl text-muted-foreground md:text-lg">Choose a complete celebration spread or a savoury platter made for sharing.</p>
            </div>
            <img src={comboCollage} alt="Celebration cake surrounded by sweet treats and savoury platters" width={478} height={478} className="h-64 w-full rounded-3xl border border-border bg-card object-contain p-1 shadow-md sm:h-80" fetchPriority="high" />
          </div>
        </section>

        <section className="py-14 md:py-20" aria-labelledby="celebration-combos-heading">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <p className="section-eyebrow">For your special occasion</p>
              <h2 id="celebration-combos-heading" className="font-display mt-2 text-3xl font-bold md:text-4xl">Celebration Combos</h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">A celebration cake, sweet treats and a generous savoury spread together.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6">
              {combos.map((combo) => (
                <article key={combo.name} className="menu-card flex min-w-0 flex-col overflow-hidden">
                  <div className="bg-blush p-3 text-center sm:p-8">
                    <h3 className="font-display text-base font-bold sm:text-3xl">{combo.name}</h3>
                    <p className="mt-1 text-[11px] font-semibold tracking-wide text-primary uppercase sm:mt-2 sm:text-sm">{combo.total}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-8">
                    <ul className="grid flex-1 gap-1.5 sm:grid-cols-2 sm:gap-3">
                      {combo.items.map((item) => <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-3 sm:text-sm"><span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary sm:h-2 sm:w-2" />{item}</li>)}
                    </ul>
                    <div className="mt-5 text-center sm:mt-8">
                      <p className="text-[11px] font-semibold tracking-widest text-muted-foreground uppercase sm:text-xs">Price</p>
                      <p className="font-display mt-1 text-2xl font-bold text-primary sm:text-4xl">{combo.price}</p>
                    </div>
                    <a href={waLink(`Hi Flavour Pantry! I'd like to enquire about the ${combo.name} at ${combo.price}.`)} target="_blank" rel="noreferrer" className="btn-outline mt-4 w-full !px-2 !py-2 text-center text-xs sm:mt-6 sm:!px-4 sm:!py-3 sm:text-sm"><MessageCircle className="h-4 w-4 shrink-0" />Enquire on WhatsApp</a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-3xl border border-border bg-card p-6 text-center shadow-sm sm:p-8">
              <h3 className="font-display text-xl font-bold sm:text-2xl">Every Combo Includes</h3>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                {comboIncludes.map((item) => <span key={item} className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-2 text-sm font-semibold"><Check className="h-4 w-4 text-primary" />{item}</span>)}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-blush py-14 md:py-20" aria-labelledby="savoury-platters-heading">
          <div className="mx-auto max-w-6xl px-4">
            <div className="text-center">
              <p className="section-eyebrow">Made to share</p>
              <h2 id="savoury-platters-heading" className="font-display mt-2 text-3xl font-bold md:text-4xl">Savoury Platters</h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">Fresh halaal favourites, prepared for your table.</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
              {savouryPlatters.map((platter) => (
                <article key={platter.name} className="menu-card flex min-w-0 flex-col p-4 sm:p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display min-w-0 text-lg font-bold sm:text-xl">{platter.name}</h3>
                    <span className="shrink-0 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-primary">{platter.pieces}</span>
                  </div>
                  <p className="mt-2 text-lg font-bold text-primary">{platter.price}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-xs text-muted-foreground sm:text-sm">
                    {platter.items.map((item) => <li key={item} className="flex items-start gap-2"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" /><span>{item}</span></li>)}
                  </ul>
                  <a href={waLink(`Hi Flavour Pantry! I'd like to order the ${platter.name} (${platter.price}).`)} target="_blank" rel="noreferrer" className="btn-outline mt-5 w-full !px-2 !py-2.5 text-center text-xs sm:!px-4 sm:text-sm"><MessageCircle className="h-4 w-4" />Order on WhatsApp</a>
                </article>
              ))}
            </div>
            <OrderingPolicies />
          </div>
        </section>
        <MenuCrossNavigation active="combos" />
      </main>
      <SiteFooter />
    </div>
  );
}
