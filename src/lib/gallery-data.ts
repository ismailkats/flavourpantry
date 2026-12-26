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

// Check each extension (.jpg / .webp / .png) against what is actually listed in src/assets
import img20260527153434 from "@/assets/20260527_153434.jpg";
import img20260527153843 from "@/assets/20260527_153843.jpg";
import img20260530015905 from "@/assets/20260530_015905.jpg";
import img20260627084021 from "@/assets/20260627_084021.jpg";
import img20260820190049 from "@/assets/20260820_190049.jpg";
import img20260903202006 from "@/assets/20260903_202006.jpg";
import img20260903202012 from "@/assets/20260903_202012.jpg";
import img20260903202017 from "@/assets/20260903_202017.jpg";
import img20260903202023 from "@/assets/20260903_202023.jpg";
import img20261009161218 from "@/assets/20261009_161218.jpg";
import img20261009161310 from "@/assets/20261009_161310.jpg";
import img20261119195956 from "@/assets/20261119_195956.jpg";
import img20261209122007 from "@/assets/20261209_122007.jpg";
import img20261211073603 from "@/assets/20261211_073603.jpg";
import beneditImg from "@/assets/BENEDIT.jpg";
import benotoCakeNew from "@/assets/benoto cake.jpg";
import biscuitImg from "@/assets/BISCUIT.jpg";
import cake2Img from "@/assets/CAKE 2.jpg";
import cake3Img from "@/assets/CAKE 3.jpg";
import cake4Img from "@/assets/CAKE 4.jpg";
import cake6Img from "@/assets/CAKE 6.jpg";
import cake7Img from "@/assets/CAKE 7.jpg";
import cake8Img from "@/assets/CAKE 8.jpg";
import cakeImg from "@/assets/CAKE.jpg";
import cakes5Img from "@/assets/CAKES.jpeg5";
import cheeseCakesImg from "@/assets/CHEESE CAKES.jpg";
import comboImg from "@/assets/combo.jpg";
import cupcakes2Img from "@/assets/CUPCAKES 2.jpg";
import cupcakesImg from "@/assets/CUPCAKES.jpg";
import desserts2Img from "@/assets/DESSERTS 2.jpg";
import dessertsImg from "@/assets/DESSERTS.jpg";
import elsaImg from "@/assets/ELSA.jpg";
import fancyCakes3Img from "@/assets/FANCY CAKES. 3.jpg";
import fancyCakes4Img from "@/assets/FANCY CAKES. 4.jpg";
import fancyCakes2Img from "@/assets/FANCY CAKES.jpeg2";
import fancyCakesImg from "@/assets/FANCY CAKES.jpg";
import ganacheImg from "@/assets/GANACHE.jpg";
import wa202512260026 from "@/assets/IMG-20251226-WA0026.jpg";
import wa2025122600281 from "@/assets/IMG-20251226-WA0028(1).jpg";
import wa202512260028 from "@/assets/IMG-20251226-WA0028.jpg";
import wa202512280003 from "@/assets/IMG-20251228-WA0003.jpg";
import matricCakeNew from "@/assets/MATRIC CAKE.jpg";
import matricComboImg from "@/assets/matric combo.jpg";
import pieImg from "@/assets/pie.jpg";
import samoosaImg from "@/assets/samoosa.jpg";
import savoury2Img from "@/assets/savoury 2.jpg";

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

  { title: "Gallery Photo 1", src: img20260527153434, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 2", src: img20260527153843, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 3", src: img20260530015905, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 4", src: img20260627084021, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 5", src: img20260820190049, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 6", src: img20260903202006, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 7", src: img20260903202012, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 8", src: img20260903202017, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 9", src: img20260903202023, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 10", src: img20261009161218, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 11", src: img20261009161310, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 12", src: img20261119195956, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 13", src: img20261209122007, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Gallery Photo 14", src: img20261211073603, alt: "Flavour Pantry GQ baking and catering showcase", width: 1200, height: 900 },
  { title: "Benedit", src: beneditImg, alt: "Flavour Pantry GQ custom treat", width: 1200, height: 900 },
  { title: "Bento Cake", src: benotoCakeNew, alt: "Custom bento cake by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Biscuits", src: biscuitImg, alt: "Baked biscuits by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Cake 2", src: cake2Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake 3", src: cake3Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake 4", src: cake4Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake 6", src: cake6Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake 7", src: cake7Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake 8", src: cake8Img, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cake", src: cakeImg, alt: "Custom celebration cake", width: 1200, height: 900 },
  { title: "Cakes Selection", src: cakes5Img, alt: "Assorted cakes by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Cheesecakes", src: cheeseCakesImg, alt: "Cheesecakes by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Combo", src: comboImg, alt: "Sweet and savoury combo by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Cupcakes 2", src: cupcakes2Img, alt: "Decorated cupcakes", width: 1200, height: 900 },
  { title: "Cupcakes", src: cupcakesImg, alt: "Decorated cupcakes", width: 1200, height: 900 },
  { title: "Desserts 2", src: desserts2Img, alt: "Assorted desserts", width: 1200, height: 900 },
  { title: "Desserts", src: dessertsImg, alt: "Assorted desserts", width: 1200, height: 900 },
  { title: "Elsa Cake", src: elsaImg, alt: "Elsa-themed celebration cake", width: 1200, height: 900 },
  { title: "Fancy Cakes 3", src: fancyCakes3Img, alt: "Assorted fancy cakes", width: 1200, height: 900 },
  { title: "Fancy Cakes 4", src: fancyCakes4Img, alt: "Assorted fancy cakes", width: 1200, height: 900 },
  { title: "Fancy Cakes 2", src: fancyCakes2Img, alt: "Assorted fancy cakes", width: 1200, height: 900 },
  { title: "Fancy Cakes", src: fancyCakesImg, alt: "Assorted fancy cakes", width: 1200, height: 900 },
  { title: "Ganache", src: ganacheImg, alt: "Chocolate ganache treat", width: 1200, height: 900 },
  { title: "WhatsApp Showcase 1", src: wa202512260026, alt: "Flavour Pantry GQ order showcase", width: 1200, height: 900 },
  { title: "WhatsApp Showcase 2", src: wa2025122600281, alt: "Flavour Pantry GQ order showcase", width: 1200, height: 900 },
  { title: "WhatsApp Showcase 3", src: wa202512260028, alt: "Flavour Pantry GQ order showcase", width: 1200, height: 900 },
  { title: "WhatsApp Showcase 4", src: wa202512280003, alt: "Flavour Pantry GQ order showcase", width: 1200, height: 900 },
  { title: "Matric Cake", src: matricCakeNew, alt: "Matric celebration cake", width: 1200, height: 900 },
  { title: "Matric Combo", src: matricComboImg, alt: "Matric celebration combo", width: 1200, height: 900 },
  { title: "Pie", src: pieImg, alt: "Baked pie by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Samoosa", src: samoosaImg, alt: "Samoosas by Flavour Pantry GQ", width: 1200, height: 900 },
  { title: "Savoury 2", src: savoury2Img, alt: "Savoury treats by Flavour Pantry GQ", width: 1200, height: 900 },
];
