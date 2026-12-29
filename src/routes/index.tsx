import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Cake, ChevronLeft, ChevronRight, Croissant, Mail, MapPin, MessageCircle, Pause, Play, ShieldCheck } from "lucide-react";

import heroAvif from "@/assets/hero.avif";
import heroImg from "@/assets/hero.webp";
import logo from "@/assets/logo.webp";
import whatsappQr from "@/assets/whatsapp_qr.webp";
import savouryAsset from "@/assets/savoury.webp";
import sweetAsset from "@/assets/sweet.webp";
import comboCollage from "@/assets/combo-party-collage.webp";
import { galleryImages } from "@/lib/gallery-data";
import { OrderingPolicies, SiteFooter, SiteHeader, waLink } from "@/components/site-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flavour Pantry GQ | Home-Baked Cakes & Savouries" },
      { name: "description", content: "Home-baked cakes, desserts and halaal savouries in Malabar, Gqeberha. Order on WhatsApp 081 510 8257." },
      { name: "author", content: "Flavour Pantry GQ" },
      { property: "og:title", content: "Flavour Pantry GQ | Home-Baked Cakes & Savouries" },
      { property: "og:description", content: "Home-baked cakes, desserts and halaal savouries in Malabar, Gqeberha. Order on WhatsApp 081 510 8257." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "preload", as: "image", href: logo, type: "image/webp", fetchPriority: "high" }],
  }),
  component: Index,
});

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.96L.05 24l6.3-1.65a11.85 11.85 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.44-8.42Zm-8.46 18.3h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.64-.24-.37a9.88 9.88 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % galleryImages.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const showPhoto = (direction: number) => {
    setPlaying(false);
    setSlideIndex((current) => (current + direction + galleryImages.length) % galleryImages.length);
  };
  const photo = galleryImages[slideIndex];

  return (
    <section className="relative overflow-hidden">
      <picture>
        <source srcSet={heroAvif} type="image/avif" />
        <img src={heroImg} alt="" width={1920} height={1024} className="absolute inset-0 h-full w-full object-cover opacity-15" fetchPriority="low" />
      </picture>
      <div className="relative mx-auto flex max-w-4xl flex-col items-center px-4 pt-16 pb-10 text-center md:pt-24">
        <img src={logo} alt="Flavour Pantry GQ logo" width={1144} height={709} className="h-40 w-auto md:h-52" fetchPriority="high" />
        <p className="font-script mt-3 text-4xl text-primary md:text-5xl">Where Sweet Meets Savoury</p>
        <p className="mt-5 max-w-2xl text-sm font-semibold tracking-wide text-foreground uppercase md:text-base">
          Cakes • Desserts • Halaal Savouries • Celebration Catering
        </p>
        <p className="mt-3 text-muted-foreground md:text-lg">Made fresh to order in Malabar, Gqeberha</p>
        <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold tracking-widest text-primary-foreground uppercase shadow-md md:text-sm">
          <ShieldCheck className="h-4 w-4" />Strictly Halaal
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href="#menus" className="btn-primary uppercase tracking-wide"><Cake className="h-4 w-4" />View Our Menus</a>
        </div>
      </div>
      {photo && (
        <div className="relative mx-auto max-w-6xl px-4 pb-14">
          <div className="relative isolate h-64 overflow-hidden rounded-3xl border border-border shadow-lg sm:h-80 md:h-[26rem]" aria-label="Celebration photo slideshow" aria-roledescription="carousel">
            <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} fetchPriority={slideIndex === 0 ? "high" : "low"} className="absolute inset-0 -z-10 size-full object-cover" />
            <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 text-white sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                {photo.title && <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">{photo.title}</h2>}
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => showPhoto(-1)} aria-label="Previous photo" className="rounded-full border border-white/50 bg-black/25 p-3 text-white hover:bg-black/50"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" onClick={() => setPlaying((current) => !current)} aria-label={playing ? "Pause slideshow" : "Play slideshow"} className="rounded-full border border-white/50 bg-black/25 p-3 text-white hover:bg-black/50">{playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}</button>
                <button type="button" onClick={() => showPhoto(1)} aria-label="Next photo" className="rounded-full border border-white/50 bg-black/25 p-3 text-white hover:bg-black/50"><ChevronRight className="h-5 w-5" /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function MenuChoices() {
  return (
    <section id="menus" className="bg-blush py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center">
          <p className="section-eyebrow">Our Menu</p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Pick a side, or take both</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:gap-8">
          <article className="menu-card">
            <img src={sweetAsset} alt="Pink mixer decorated with flowers and cupcakes" width={736} height={1288} className="h-36 w-full object-cover object-center sm:h-52 md:h-72" loading="lazy" decoding="async" />
            <div className="p-3 sm:p-5 md:p-8">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3"><span className="rounded-full bg-accent p-2 text-primary"><Cake className="h-4 w-4 sm:h-5 sm:w-5" /></span><h3 className="font-display text-base font-bold uppercase tracking-wide sm:text-xl md:text-2xl">Sweet Treats</h3></div>
              <p className="mt-3 text-xs text-muted-foreground sm:text-sm md:text-base">Cakes • Cupcakes • Bento Cakes • Cheesecakes • Desserts • Fancies</p>
              <Link to="/sweet" className="btn-primary mt-4 w-full !px-2 text-center text-xs sm:mt-6 sm:!px-5 sm:text-sm md:text-base">See Sweet Menu</Link>
            </div>
          </article>
          <article className="menu-card">
            <img src={savouryAsset} alt="Flavour Pantry GQ halaal savoury platter" width={1275} height={1233} className="h-36 w-full object-cover object-center sm:h-52 md:h-72" loading="lazy" decoding="async" />
            <div className="p-3 sm:p-5 md:p-8">
              <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3"><span className="rounded-full bg-accent p-2 text-primary"><Croissant className="h-4 w-4 sm:h-5 sm:w-5" /></span><h3 className="font-display text-base font-bold uppercase tracking-wide sm:text-xl md:text-2xl">Savoury Favourites</h3></div>
              <p className="mt-3 text-xs text-muted-foreground sm:text-sm md:text-base">Samoosas • Pies • Quiche • Pizza • Wraps • Subs</p>
              <Link to="/savoury" className="btn-primary mt-4 w-full !px-2 text-center text-xs sm:mt-6 sm:!px-5 sm:text-sm md:text-base">See Savoury Menu</Link>
            </div>
          </article>
        </div>
        <article className="menu-card mt-6 grid overflow-hidden md:grid-cols-2">
          <img src={comboCollage} alt="Celebration cake surrounded by sweet treats and savoury platters" width={478} height={478} className="h-48 w-full object-cover sm:h-64 md:h-full md:min-h-72" loading="lazy" decoding="async" />
          <div className="flex flex-col items-start justify-center p-5 sm:p-8 md:p-10">
            <p className="section-eyebrow">A little of everything</p>
            <h3 className="font-display mt-2 text-2xl font-bold sm:text-3xl">Combos & Platters</h3>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">The complete celebration spread: custom celebration cakes, matching cupcakes, sweet fancies, and halaal savoury sharing platters.</p>
            <Link to="/combos-and-platters" className="btn-primary mt-6">See Combos & Platters</Link>
          </div>
        </article>
      </div>
    </section>
  );
}

const testimonials = [
  { name: "Cammy", tag: "Cake", quote: "The cake was divine—we all really enjoyed it. You are so talented, Shumeeze." },
  { name: "Ridwaana H.", tag: "Savouries", quote: "Your savouries were very nice and your prices are reasonable." },
  { name: "Nasreen S.", tag: "Cake", quote: "Your cake was absolutely delicious. We all enjoyed it thoroughly." },
  { name: "Nazier D.", tag: "Fancy Cakes", quote: "The fancy cakes were delicious. The lamingtons melt in my mouth." },
  { name: "Aunty Bernie", tag: "Order", quote: "Big thanks for everything you did—I'm very pleased and appreciate it a thousand times." },
  { name: "Sherolene", tag: "Order", quote: "Thank you so much, my baby—it was really lovely." },
  { name: "Joslin", tag: "Order", quote: "Thank you doll, I love the sizes. Haven't had it yet—will use it for Christmas." },
  { name: "Tasneem E.", tag: "Savouries", quote: "The savouries were absolutely divine; I really enjoyed them." },
  { name: "Rahma", tag: "Cake", quote: "The cake was really nice, and my family is planning to order another cake from you." },
  { name: "Sean F.", tag: "Cake", quote: "The cake was very delicious. Thank you very much—I will definitely recommend you to others." },
  { name: "Rabia Ahmed", tag: "Savouries", quote: "The savouries were delicious—all done already!" },
];

function Testimonials() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setReviewIndex((current) => (current + 1) % testimonials.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const showReview = (direction: number) => {
    setPlaying(false);
    setReviewIndex((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 40) {
      showReview(diff < 0 ? 1 : -1);
    }
  };

  const review = testimonials[reviewIndex];

  return (
    <section className="py-14" aria-label="Customer reviews" aria-roledescription="carousel">
      <div className="mx-auto max-w-4xl px-4">
        <div
          className="menu-card p-6 text-center sm:p-10"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <p className="section-eyebrow">Kind words from our customers</p>
          <h2 className="font-display mt-2 text-2xl font-bold sm:text-3xl">Made with love, enjoyed by you</h2>
          {review && (
            <article className="mx-auto mt-6 max-w-2xl" aria-live="polite">
              <blockquote className="font-display text-xl leading-relaxed text-foreground sm:text-2xl">“{review.quote}”</blockquote>
              <p className="mt-4 text-sm font-semibold">{review.name} <span className="font-normal text-muted-foreground">· {review.tag}</span></p>
            </article>
          )}
          <div className="mt-6 flex items-center justify-center">
            <button
              type="button"
              onClick={() => setPlaying((current) => !current)}
              aria-label={playing ? "Stop automatic reviews" : "Start automatic reviews"}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {playing ? "Stop automatic reviews" : "Start automatic reviews"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const steps = [
    "Message us on WhatsApp with what you'd like and your date.",
    "We confirm your order and arrange payment on WhatsApp.",
    "Collect your freshly prepared goodies in Malabar.",
  ];

  return (
    <section id="contact" className="bg-blush py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="text-center"><p className="section-eyebrow">Order & Contact</p><h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">Ordering is easy — just WhatsApp us</h2></div>
        <div className="mt-12 grid grid-cols-3 gap-2 sm:gap-4 md:gap-8">
          {steps.map((step, index) => (
            <div key={step} className="menu-card min-w-0 p-2 text-center sm:p-5 md:p-8"><span className="font-display mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground sm:h-12 sm:w-12 sm:text-xl">{index + 1}</span><p className="mt-3 break-words text-[11px] leading-snug text-muted-foreground sm:mt-4 sm:text-sm">{step}</p></div>
          ))}
        </div>
        <div className="mt-14 grid items-center gap-10 rounded-3xl border border-border bg-card p-8 shadow-md md:grid-cols-2 md:p-12">
          <div>
            <h3 className="font-display text-2xl font-bold">Get in touch</h3>
            <div className="mt-6 space-y-4">
              <a href={waLink("Hi Flavour Pantry!")} target="_blank" rel="noreferrer" className="flex items-center gap-3 font-semibold text-primary"><WhatsAppIcon className="h-5 w-5 text-[#25D366]" />081 510 8257</a>
              <a href="mailto:flavourpantrygq@gmail.com" className="flex items-center gap-3 font-semibold text-primary"><Mail className="h-5 w-5" />flavourpantrygq@gmail.com</a>
              <p className="flex items-center gap-3 text-muted-foreground"><MapPin className="h-5 w-5 text-primary" />Malabar, Gqeberha</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="hidden flex-col items-center md:flex">
              <img src={whatsappQr} alt="WhatsApp QR code — scan to chat with Flavour Pantry GQ" width={512} height={512} className="h-48 w-48 rounded-2xl border border-border" loading="lazy" decoding="async" />
              <p className="mt-4 text-sm text-muted-foreground">Scan to chat with us on WhatsApp.<br />Orders and payments are arranged on WhatsApp for now.</p>
            </div>
            <a href={waLink("Hi Flavour Pantry! I'd like to place an order.")} target="_blank" rel="noreferrer" className="btn-primary mt-5"><MessageCircle className="h-4 w-4" />Chat with us on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main><Hero /><MenuChoices /><Contact /><OrderingPolicies /><Testimonials /></main>
      <SiteFooter />
    </div>
  );
}
