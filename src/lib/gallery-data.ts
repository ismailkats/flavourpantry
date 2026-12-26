import blueyBirthdayCake from "@/assets/bluey-birthday-cake.webp";
import boxedDesserts from "@/assets/boxed-desserts.webp";
import birthdayCake from "@/assets/birthday-cake.webp";
import celebrationFunctionTable from "@/assets/celebration-function-table.webp";
import chocolateBundtCake from "@/assets/chocolate-bundt-cake.webp";
import comboPartyCollage from "@/assets/combo-party-collage.webp";
import celebrateCake from "@/assets/celebrate-cake.webp";
import fancyCakesBox from "@/assets/fancy-cakes-box.webp";
import graduationCake from "@/assets/graduation-cake.webp";
import largeMatricCake from "@/assets/large-matric-cake.webp";
import nikeCelebrationCake from "@/assets/nike-celebration-cake.webp";
import pecanCake from "@/assets/pecan-cake.webp";
import rectangularCake from "@/assets/rectangular-cake.webp";
import roseCakeCupcakes from "@/assets/rose-cake-cupcakes.webp";
import whiteBirthdayCake from "@/assets/white-birthday-cake.webp";

export type GalleryImage = {
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const galleryImages: GalleryImage[] = [
  { title: "Celebration Combos", src: comboPartyCollage, alt: "Celebration cake surrounded by sweet treats and savoury platters", width: 478, height: 478 },
  { title: "White Birthday Cake", src: whiteBirthdayCake, alt: "White rectangular birthday cake", width: 1600, height: 900 },
  { title: "Chocolate Bundt Cake", src: chocolateBundtCake, alt: "Chocolate drip bundt cake with strawberries", width: 1600, height: 900 },
  { title: "Celebration Table", src: celebrationFunctionTable, alt: "A celebration table decorated with cakes, cupcakes and savoury treats", width: 1600, height: 900 },
  { title: "Graduation Cake", src: graduationCake, alt: "Graduation cake with a mortarboard topper", width: 941, height: 1672 },
  { title: "Rose Cake & Cupcakes", src: roseCakeCupcakes, alt: "White and red rose cake with matching cupcakes", width: 1671, height: 941 },
  { title: "Bluey Birthday Cake", src: blueyBirthdayCake, alt: "Bluey-themed birthday cake with colourful decorations", width: 1167, height: 1348 },
  { title: "Celebration Cake", src: nikeCelebrationCake, alt: "Decorated celebration cake", width: 1156, height: 1360 },
  { title: "Dessert Boxes", src: boxedDesserts, alt: "Assorted boxed dessert slices", width: 1600, height: 900 },
  { title: "Fancy Cakes", src: fancyCakesBox, alt: "Box of assorted fancy cakes and pastries", width: 1152, height: 864 },
  { title: "6 inch Pecan Cake", src: pecanCake, alt: "White-frosted pecan cake topped with pecans and decorative piping", width: 1218, height: 1292 },
  { title: "Rectangular Cake", src: rectangularCake, alt: "Rectangular white cake with piped borders and gold decorations", width: 1600, height: 900 },
  { title: "Celebrate Cake", src: celebrateCake, alt: "Black and cream graduation cake with a mortarboard and diploma decorations", width: 941, height: 1672 },
  { title: "Birthday Cake", src: birthdayCake, alt: "Pink Bluey-themed birthday cake with rainbow and character toppers", width: 1167, height: 1348 },
  { title: "Large Matric Cake", src: largeMatricCake, alt: "Pale matric celebration cake with gold and rose-gold decorations", width: 1600, height: 900 },
];