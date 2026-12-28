import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Cake, ChefHat, ChevronLeft, ChevronRight, Croissant, Mail, MapPin, MessageCircle, Pause, PartyPopper, Phone, Play, ShieldCheck } from "lucide-react";

import blueCupcakes from "@/assets/blue_cupcakes.webp";
import eclairs from "@/assets/eclairs.webp";
import heroAvif from "@/assets/hero.avif";
import heroImg from "@/assets/hero.webp";
import lemonTarts from "@/assets/lemon_tarts.webp";
import logo from "@/assets/logo.webp";
import pies from "@/assets/pies.webp";
import samoosas from "@/assets/samoosas.webp";
import whatsappQr from "@/assets/whatsapp_qr.webp";
import cadburyClearAsset from "@/assets/cadbury-ganache-clear.webp";
import fancyCakesAsset from "@/assets/fancy-cakes-platter.webp";
import matricComboAsset from "@/assets/matric-combo.webp";
import miniPizzasAsset from "@/assets/mini-pizzas-gallery.webp";
import savouryAsset from "@/assets/savoury.webp";
import savouryPlatterAsset from "@/assets/savoury-platter-gallery.webp";
import savouryRoundPlatterAsset from "@/assets/savoury-round-platter-gallery.webp";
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

const marqueeImages = [
  { src: fancyCakesAsset, alt: "Assorted fancy cakes platter", width: 370, height: 259 },
  { src: cadburyClearAsset, alt: "Cadbury ganache bundt cake", width: 720, height: 742 },
  { src: blueCupcakes, alt: "Freshly piped cupcakes", width: 391, height: 314 },
  { src: lemonTarts, alt: "Lemon curd tarts", width: 193, height: 248 },
  { src: eclairs, alt: "Chocolate eclairs", width: 266, height: 248 },
  { src: samoosas, alt: "Golden crispy samoosas", width: 1024, height: 1024 },
  { src: pies, alt: "Golden homemade savoury pies", width: 1024, height: 1024 },
  { src: savouryPlatterAsset, alt: "Assorted savoury platter", width: 512, height: 640 },
  { src: miniPizzasAsset, alt: "Freshly prepared mini pizzas", width: 621, height: 907 },
  { src: savouryRoundPlatterAsset, alt: "Savoury platter with spring rolls and mini pizzas", width: 646, height: 537 },
];

function Hero() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
