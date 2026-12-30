import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { MenuCrossNavigation, SiteFooter, SiteHeader } from "@/components/site-shell";
import { galleryImages, type GalleryImage } from "@/lib/gallery-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Flavour Pantry GQ" },
      { name: "description", content: "Browse cakes, sweet treats and savoury spreads made by Flavour Pantry GQ in Malabar, Gqeberha." },
      { property: "og:title", content: "Gallery | Flavour Pantry GQ" },
      { property: "og:description", content: "A look at celebration cakes, sweet treats and savoury spreads from Flavour Pantry GQ." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <section className="bg-blush py-14 text-center md:py-20">
          <div className="mx-auto max-w-3xl px-4">
            <p className="section-eyebrow">Made for sharing</p>
            <h1 className="font-display mt-3 text-4xl font-bold md:text-5xl">Our Gallery</h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground md:text-lg">A peek at the cakes, treats and savoury spreads made for your celebrations.</p>
          </div>
        </section>
        <section className="py-12 md:py-16" aria-label="Food photo gallery">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {galleryImages.map((image, index) => (
              <button key={`${image.src}-${index}`} type="button" onClick={() => setSelectedImage(image)} aria-label={`Open ${image.title || image.alt || "gallery"} photo`} className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} className="aspect-[4/3] w-full bg-card object-contain p-1 transition-transform duration-300 group-hover:scale-105" loading="lazy" decoding="async" />
                {image.title.trim() && <span className="block p-3 text-sm font-semibold sm:p-4">{image.title}</span>}
              </button>
            ))}
          </div>
        </section>
        <MenuCrossNavigation />
      </main>
      <SiteFooter />
      <Dialog open={selectedImage !== null} onOpenChange={(open) => { if (!open) setSelectedImage(null); }}>
        <DialogContent className="flex h-[100dvh] w-screen max-w-none flex-col items-center justify-center rounded-none border-0 bg-background/95 p-4 sm:p-8">
          <DialogTitle className="sr-only">{selectedImage?.title || selectedImage?.alt || "Photo preview"}</DialogTitle>
          {selectedImage && <img src={selectedImage.src} alt={selectedImage.alt} width={selectedImage.width} height={selectedImage.height} className="max-h-[82dvh] max-w-full object-contain" />}
          {selectedImage?.title.trim() && <p className="mt-3 text-center text-sm font-semibold">{selectedImage.title}</p>}
        </DialogContent>
      </Dialog>
    </div>
  );
}
