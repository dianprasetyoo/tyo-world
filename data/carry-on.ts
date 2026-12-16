import type { CarryOnItem } from "@/types";

/** What is inside the cabin bag once it is opened. Order sets the packing order. */
export const carryOn: CarryOnItem[] = [
  {
    art: "laptop",
    name: "Laptop",
    note: "Where the work lives. The stickers are not optional.",
  },
  {
    art: "hoodie",
    name: "Hoodie",
    note: "Office air conditioning is set to arctic. Always.",
  },
  {
    art: "headphones",
    name: "Headphones",
    note: "Noise cancelling on means deep focus mode on.",
  },
  {
    art: "duck",
    name: "Rubber duck",
    note: "Senior debugging partner. Listens, never interrupts.",
  },
  {
    art: "tumbler",
    name: "Coffee",
    note: "Fuel for the next deploy. Refills are part of the process.",
  },
  {
    art: "sketchbook",
    name: "Sketchbook",
    note: "Every component starts as a box drawn on paper.",
  },
  {
    art: "phone",
    name: "Test phone",
    note: "“Works on the simulator” is not a release note.",
  },
  {
    art: "chargers",
    name: "Cables & hub",
    note: "One adapter for every port ever invented.",
  },
];
