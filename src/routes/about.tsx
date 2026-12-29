import { createFileRoute } from "@tanstack/react-router";
import { ChefHat, Heart, MapPin, MessageCircle, PartyPopper, ShieldCheck } from "lucide-react";

import { MenuCrossNavigation, SiteFooter, SiteHeader, waLink } from "@/components/site-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Flavour Pantry GQ" },
      { name: "description", content: "Discover the story behind Flavour Pantry GQ, a family-run home bakery in Malabar, Gqeberha." },
      { property: "og:title", content: "Our Story | Flavour Pantry GQ" },
      { property: "og:description", content: "Meet the family behind Flavour Pantry GQ and our freshly made sweet and savoury food." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function WhyChooseUs() {
  const reasons = [
    { icon: ChefHat, title: "Made Fresh to Order", text: "Every order is baked and prepared fresh for your date — nothing sits on a shelf." },
    { icon: ShieldCheck, title: "100% Fully Halaal", text: "Prepared with premium quality halaal ingredients, start to finish." },
    { icon: PartyPopper, title: "Perfect for Celebrations", text: "Cakes, platters and combos for farewells, birthdays and family functions." },
    { icon: MapPin, title: "Proudly Based in Malabar, Gqeberha", text: "A home kitchen serving our local community, with easy collection in Malabar." },
  ];

  return (
    <section className="bg-blush py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="section-eyebrow">Why Choose Flavour Pantry?</p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Made with care, every single order</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <div key={reason.title} className="menu-card h-full p-7 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary">
                <reason.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display mt-4 text-lg font-bold">{reason.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{reason.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-blush py-14 text-center md:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <p className="section-eyebrow">Est. 2025</p>
            <h1 className="font-display mt-3 text-4xl font-bold md:text-5xl">Our Story</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">Homemade sweet and savoury favourites, prepared with care in Malabar.</p>
          </div>
        </section>
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <p className="text-lg text-muted-foreground">Flavour Pantry GQ started in 2025 in a family kitchen in Malabar, Gqeberha, with a simple idea: proper halaal home baking that tastes like it was made for you, because it was.</p>
            <p className="mt-5 text-lg text-muted-foreground">Orders are baked fresh daily — fancy cakes for tea trays, bento cakes for birthdays, trays of samoosas and pies for Ramadhaan, and combo packages for matric farewells. Nothing sits on a shelf.</p>
            <p className="mt-5 text-lg text-muted-foreground">We use fresh, premium-quality halaal ingredients, keep our batches small, and treat every order like it is going to our own table.</p>
            <p className="mt-7 flex items-center justify-center gap-2 font-semibold text-primary"><Heart className="h-5 w-5" />Homemade with love</p>
            <a href={waLink("Hi Flavour Pantry! I'd like to place an order.")} target="_blank" rel="noreferrer" className="btn-primary mt-8"><MessageCircle className="h-4 w-4" />WhatsApp Us</a>
          </div>
        </section>
        <WhyChooseUs />
        <MenuCrossNavigation />
      </main>
      <SiteFooter />
    </div>
  );
}
