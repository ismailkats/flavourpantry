import bentoCake from "@/assets/bento_cake.webp";
import blueCupcakes from "@/assets/blue_cupcakes.webp";
import cadburyAsset from "@/assets/cadbury-ganache-clear.webp";
import cheesecakesAsset from "@/assets/cheesecakes.webp";
import dessertsAsset from "@/assets/desserts.webp";
import fancyCakesAsset from "@/assets/fancy-cakes-platter.webp";
import pieAsset from "@/assets/pie-menu.webp";
import samoosaAsset from "@/assets/samoosa-menu.webp";
import savouryMenuAsset from "@/assets/savoury-menu.webp";
import pecanCakePhoto from "@/assets/pecan-cake.webp";
import rectangularCakePhoto from "@/assets/rectangular-cake.webp";
import celebrateCakePhoto from "@/assets/celebrate-cake.webp";
import birthdayCakePhoto from "@/assets/birthday-cake.webp";
import matricCakePhoto from "@/assets/large-matric-cake.webp";

export type MenuItem = { name: string; price: string };

export type MenuPlatter = { name: string; price: string; pieces: string; items: string[] };

export type MenuSection = {
  title: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  description?: string;
  note?: string;
  items: MenuItem[];
};

export const sweetMenu: MenuSection[] = [
  {
    title: "Fancy Cakes Platter",
    image: fancyCakesAsset,
    width: 370,
    height: 259,
    alt: "Assorted fancy cakes platter",
    description:
      "A beautiful mixed platter — pastry horns, caramel tarts, chocolate eclairs, lemon curd tarts, granadilla & pineapple tarts, lamingtons, milk tarts, vanilla cupcakes and snow balls.",
    items: [
      { name: "Platter of 100", price: "R560" },
      { name: "Platter of 50", price: "R300" },
    ],
  },
  {
    title: "Cadbury Ganache Cakes",
    image: cadburyAsset,
    width: 720,
    height: 742,
    alt: "Cadbury ganache bundt cake",
    items: [
      { name: "Large Cadbury ganache bundt cake", price: "R350" },
      { name: "Mini Cadbury ganache cakes", price: "R170 per dozen" },
    ],
  },
  {
    title: "Cupcakes",
    image: blueCupcakes,
    width: 391,
    height: 314,
    alt: "Freshly piped cupcakes",
    items: [
      { name: "Carrot cupcakes with cream cheese", price: "R170 per dozen" },
      { name: "Burfee cupcakes with cream", price: "R150 per dozen" },
      { name: "Vanilla cupcakes", price: "R150 per dozen" },
      { name: "12 matching cupcakes", price: "R200" },
    ],
  },
  {
    title: "Bento Cake",
    image: bentoCake,
    width: 477,
    height: 593,
    alt: "5 inch bento cake with buttercream rosettes",
    description:
      "5 inch bento cake — perfect for Eid gatherings, family visits and sweet moments of celebration.",
    items: [{ name: "5 inch bento cake", price: "R250" }],
  },
  {
    title: "6 inch Pecan Cake",
    image: pecanCakePhoto,
    width: 1218,
    height: 1292,
    alt: "6 inch pecan cake",
    items: [{ name: "6 inch Pecan Cake", price: "R380" }],
  },
  {
    title: "Rectangular Cake",
    image: rectangularCakePhoto,
    width: 1600,
    height: 900,
    alt: "Rectangular celebration cake",
    items: [{ name: "Rectangular Cake", price: "R400" }],
  },
  {
    title: "Celebrate Cake",
    image: celebrateCakePhoto,
    width: 941,
    height: 1672,
    alt: "Celebrate cake",
    items: [{ name: "Celebrate Cake", price: "R580" }],
  },
  {
    title: "Birthday Cake",
    image: birthdayCakePhoto,
    width: 1167,
    height: 1348,
    alt: "Birthday cake",
    items: [{ name: "Birthday Cake", price: "R650" }],
  },
  {
    title: "Large Matric Cake",
    image: matricCakePhoto,
    width: 1600,
    height: 900,
    alt: "Large matric celebration cake",
    items: [{ name: "Large Matric Cake", price: "R750" }],
  },
  {
    title: "Classic Desserts",
    image: dessertsAsset,
    width: 720,
    height: 542,
    alt: "Assorted classic dessert cups",
    items: [
      { name: "Peppermint crisp tart", price: "R25 each" },
      { name: "Trifle", price: "R25 each" },
      { name: "Malva pudding", price: "R25 each" },
    ],
  },
  {
    title: "Cheesecakes",
    image: cheesecakesAsset,
    width: 736,
    height: 948,
    alt: "Assorted mini cheesecakes",
    items: [
      { name: "Blueberry cheesecake", price: "R25 each" },
      { name: "Strawberry cheesecake", price: "R25 each" },
      { name: "Pineapple cheesecake", price: "R25 each" },
    ],
  },
];

export const savouryMenu: MenuSection[] = [
  {
    title: "Samoosas",
    image: samoosaAsset,
    width: 660,
    height: 530,
    alt: "Golden crispy samoosas",
    note: "Prices per dozen. Fresh halaal, highest quality ingredients.",
    items: [
      { name: "Potato", price: "R50 per dozen" },
      { name: "Chicken mince", price: "R55 per dozen" },
      { name: "Mutton mince", price: "R60 per dozen" },
      { name: "Cheese & corn", price: "R60 per dozen" },
      { name: "Chicken jalapeno", price: "R70 per dozen" },
    ],
  },
  {
    title: "Pies",
    image: pieAsset,
    width: 712,
    height: 404,
    alt: "Golden homemade savoury pies",
    items: [
      { name: "Sausage roll", price: "R75 per dozen" },
      { name: "Creamy chicken", price: "R80 per dozen" },
      { name: "Pepper steak", price: "R90 per dozen" },
    ],
  },
  {
    title: "Mini Savouries",
    image: savouryMenuAsset,
    width: 646,
    height: 537,
    alt: "Platter of mini savouries and heat-and-eat favourites",
    items: [
      { name: "Mini aloo paratha", price: "R50 per dozen" },
      { name: "Chicken half moons", price: "R55 per dozen" },
      { name: "Mini chicken pizza", price: "R65 per dozen" },
      { name: "Chicken spring rolls", price: "R70 per dozen" },
      { name: "Chicken & mushroom quiche", price: "R75 per dozen" },
      { name: "Mini steak pizza", price: "R75 per dozen" },
      { name: "Chicken buns", price: "R85 per dozen" },
      { name: "Steak buns", price: "R90 per dozen" },
      { name: "Chicken tikka subs", price: "R90 per dozen" },
      { name: "Chicken pittas", price: "R90 per dozen" },
      { name: "Chicken tramazini", price: "R90 per dozen" },
      { name: "Aamili savoury dip 250ml", price: "R50" },
    ],
  },
];

export const savouryPlatters: MenuPlatter[] = [
  {
    name: "Famous Savoury Platter",
    price: "R455",
    pieces: "60 pcs",
    items: ["12 Chicken & mushroom pies", "12 Chicken samoosas", "12 Half-moons", "12 Vienna pizza", "12 Spring rolls"],
  },
  {
    name: "Meat Platter",
    price: "R590",
    pieces: "60 pcs",
    items: ["12 Sliders (beef or chicken)", "12 Chicken strips", "12 Meatballs (beef or chicken)", "12 Chicken pittas", "12 Chicken wraps"],
  },
  {
    name: "Burger & Wraps Platter",
    price: "R560",
    pieces: "50 pcs",
    items: ["25 Sliders (beef or chicken)", "25 Wraps"],
  },
  {
    name: "Party Platter",
    price: "R560",
    pieces: "60 pcs",
    items: ["12 Bao buns", "12 Chicken pittas", "12 Wraps", "12 Samoosas", "12 Pies"],
  },
  {
    name: "Sandwich Platter",
    price: "R370",
    pieces: "48 pcs",
    items: ["12 Egg & mayo", "12 Cheese & tomato", "12 Chicken & mayo", "12 Tuna & mayo"],
  },
  {
    name: "Vegetarian Platter",
    price: "R420",
    pieces: "60 pcs",
    items: ["12 Cheese & corn samoosas", "12 Margarita pizzas", "12 Veggie spring rolls", "12 Spinach & feta quiches", "12 Creamy masala veggie pies"],
  },
];
