export interface NutrientProfile {
  [key: string]: string;
}

export interface Product {
  id: 'sprout' | 'gold' | 'junior' | 'core';
  line: string;
  flavour: string;
  benefitLine: string;
  themeColor: string; // CSS variable name e.g. '--sprout-500'
  accentColor: string;
  darkColor: string;
  price: number; // Base price in INR (₹)
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  ingredients: string;
  nutrients: NutrientProfile;
  flavourNotes: string;
  bgGradient: string;
  badgeClass: string;
}

export interface ProductCatalog {
  brand: string;
  netWeight: string;
  servingSize: string;
  servingsPerPouch: number;
  certifications: string[];
  usage: string[];
  products: Product[];
}

export const CATALOG_DATA: ProductCatalog = {
  brand: "Urban Vital",
  netWeight: "200g",
  servingSize: "1 scoop (20g)",
  servingsPerPouch: 10,
  certifications: [
    "FSSAI Licensed",
    "Gluten Free",
    "100% Natural",
    "No Preservatives",
    "No Artificial Colours"
  ],
  usage: ["Scoop", "Add to water or milk", "Stir & enjoy"],
  products: [
    {
      id: "sprout",
      line: "Sprout",
      flavour: "Strawberry",
      benefitLine: "Supports Growth & Immunity",
      themeColor: "--sprout-500",
      accentColor: "#8FCBB0",
      darkColor: "#9C2E3A",
      price: 599,
      originalPrice: 699,
      rating: 4.9,
      reviewCount: 142,
      image: "/assets/products/sprout.png",
      ingredients: "Multivitamin & Mineral Blend, Natural Strawberry Powder, Natural Sweetener (Stevia), Natural Flavouring.",
      nutrients: {
        "Vitamin A": "50%",
        "Vitamin C": "100%",
        "Vitamin D3": "75%",
        "Calcium": "50%",
        "Iron": "10%",
        "Zinc": "100%",
        "Vitamin B12": "75%",
        "Folate": "100%",
        "Omega-3 (DHA)": "20%"
      },
      flavourNotes: "Real sun-ripened strawberry splash with zero artificial sweet aftertaste.",
      bgGradient: "linear-gradient(135deg, #FFF0F2 0%, #FCE4E6 100%)",
      badgeClass: "pill-sprout"
    },
    {
      id: "gold",
      line: "Gold",
      flavour: "Malt",
      benefitLine: "Supports Bone & Heart Health",
      themeColor: "--gold-500",
      accentColor: "#E4B75E",
      darkColor: "#5C2E1C",
      price: 599,
      originalPrice: 699,
      rating: 4.85,
      reviewCount: 98,
      image: "/assets/products/gold.png",
      ingredients: "Multivitamin & Mineral Blend, Natural Malt Extract, Natural Sweetener (Stevia), Natural Flavouring.",
      nutrients: {
        "Vitamin D3": "50%",
        "Calcium": "30%",
        "Vitamin B12": "10%",
        "Magnesium": "30%",
        "Vitamin K2": "25%",
        "Omega-3": "60%",
        "Vitamin E": "35%",
        "Zinc": "2%",
        "Folate": "100%"
      },
      flavourNotes: "Rich, comforting golden malt profile — blends seamlessly with warm milk.",
      bgGradient: "linear-gradient(135deg, #FFF8F0 0%, #F8EAD8 100%)",
      badgeClass: "pill-gold"
    },
    {
      id: "junior",
      line: "Junior",
      flavour: "Cocoa",
      benefitLine: "Supports Focus & Energy",
      themeColor: "--junior-500",
      accentColor: "#C1652F",
      darkColor: "#2A1712",
      price: 599,
      originalPrice: 699,
      rating: 4.95,
      reviewCount: 215,
      image: "/assets/products/junior.png",
      ingredients: "Multivitamin & Mineral Blend, Natural Cocoa Powder, Natural Sweetener (Stevia), Natural Flavouring.",
      nutrients: {
        "Vitamin B1": "10%",
        "Vitamin B6": "15%",
        "Vitamin B12": "15%",
        "Vitamin C": "10%",
        "Iron": "2.5%",
        "Magnesium": "30%",
        "Zinc": "15%",
        "Folate": "100%",
        "Vitamin D3": "15%"
      },
      flavourNotes: "Silky dark cocoa profile that turns everyday milk into a nutritious chocolate ritual.",
      bgGradient: "linear-gradient(135deg, #F9F4F0 0%, #EFE3D9 100%)",
      badgeClass: "pill-junior"
    },
    {
      id: "core",
      line: "Core",
      flavour: "Vanilla",
      benefitLine: "Daily Energy & Immunity",
      themeColor: "--core-500",
      accentColor: "#2B2B26",
      darkColor: "#8A704D",
      price: 599,
      originalPrice: 699,
      rating: 4.88,
      reviewCount: 176,
      image: "/assets/products/core.png",
      ingredients: "Multivitamin & Mineral Blend, Natural Vanilla Extract, Natural Sweetener (Stevia), Natural Flavouring.",
      nutrients: {
        "Vitamin A": "50%",
        "Vitamin C": "100%",
        "Vitamin D3": "80%",
        "Vitamin E": "30%",
        "Vitamin B12": "100%",
        "Calcium": "15%",
        "Zinc": "25%",
        "Magnesium": "20%",
        "Iron": "18%"
      },
      flavourNotes: "Smooth Madagascar vanilla bean aroma — lightweight and versatile for shakes or smoothies.",
      bgGradient: "linear-gradient(135deg, #FAF8F2 0%, #F3EDDC 100%)",
      badgeClass: "pill-core"
    }
  ]
};

export const BUNDLE_DEALS = [
  {
    id: "single",
    name: "Single Pouch",
    description: "Try 1 Flavour (10 Servings)",
    discountPercent: 0,
    badge: "Starter Pack"
  },
  {
    id: "duo",
    name: "2-Pouch Duo",
    description: "Pick 2 Flavours (20 Servings)",
    discountPercent: 10,
    badge: "Save 10%"
  },
  {
    id: "variety",
    name: "4-Pouch Full Line Variety Pack",
    description: "1x Sprout + 1x Gold + 1x Junior + 1x Core (40 Servings)",
    discountPercent: 20,
    badge: "Best Value · Save 20%"
  }
];
