import { Product } from "@shared/types";
import { HealthBox } from "../types";

export const LOGO_URL =
	"https://lh3.googleusercontent.com/aida-public/AB6AXuDWoDIBSz8IUH5Y5d8jYWRS0cDCSlq1UfMDgDGGs-aojQMRc7TeUjOLozDdWHaDhzrluy8C-0L0ttAwEoaFghFj7zeRylIb35BV9kPQEiaRcvomJwvPm1MZtQJVhD07EUXWFrFfX3oIDRllyac7sV8W95PtcVq_q9EJjN2ChFgaNqjevl68kTMjycUHwcv83EaM01EI3P_wC8hvQJptn_Dg1YxQ0u5EysTO0ysqL3xjFV_2TkIXapTe";

export const HERO_IMAGE =
	"https://lh3.googleusercontent.com/aida/AP1WRLuE5KzDs7TgDxF2OcOwQbLUN98t2S8gcJn0Ed8HZQL611-sOMO6WaDdsT1Iz5qnU0WpDfE_EN_bc0yFt0xRJsDu-Xzo_Q0Y0w76zkTfSP68XZHTTZKeyg4UcxkBwjN6uXPLte2gzBFHsK81uXNKQQ5r_Ho5bNI19a_sRTHJ8SpNddiIMnSZBXzWQj-YU4utuUCct6VfxX6ooj7z8OhRFhY3EFHiGLMUpUE1C_sSSC2r1nYtP17X5CyhpZM";

// export const CATEGORIES: Category[] = [
// 	{
// 		category: "fruits",
// 		label: "Fresh",
// 		icon: "citrus",
// 		colorClass: "text-primary",
// 	},
// 	{
// 		category: "cut-veg",
// 		label: "Ready",
// 		icon: "utensils",
// 		colorClass: "text-secondary",
// 	},
// 	{
// 		category: "premium",
// 		label: "Premium",
// 		icon: "gem",
// 		colorClass: "text-primary",
// 	},
// 	{
// 		category: "boxes",
// 		label: "Boxes",
// 		icon: "package-2",
// 		colorClass: "text-gray-500",
// 	},
// 	{
// 		category: "bouquets",
// 		label: "Bouquets",
// 		icon: "ticket-check",
// 		colorClass: "text-gray-500",
// 	},
// 	{
// 		category: "immunity",
// 		label: "Immunity",
// 		icon: "hand-heart",
// 		colorClass: "text-primary",
// 	},
// ] as const;

export const HEALTH_BOXES: HealthBox[] = [
	{
		id: "iron-rich-box",
		name: "Iron Rich Box",
		tag: "BESTSELLER",
		tagColor: "primary",
		price: 499,
		originalPrice: 599,
		subtitle: "Natural Hemoglobin Boost",
		description:
			"Pomegranate, Spinach, Dates, and Beetroot. Recommended by leading nutritionists for daily energy.",
		itemsIncluded: [
			"Ruby Red Pomegranates (2 pcs)",
			"Hydroponic Baby Spinach (200g)",
			"Medjool Dates (250g)",
			"Organic Beetroot (500g)",
			"Fresh Lemon (2 pcs)",
		],
		image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCPN-Z6Sue86szEhoYkDZYLEBSP3v2WkN0MXxhGjoIC5xfOJEsqqWBgjd8w7_mfV6h5GZAiwKua_2Ow4dNfh6l67Pzlpkv4-ft2ZmBK-sh6ITJ52MAe_SmiPrtrN6PV2JuYHG5UWQzpsJA1FrLmlIdKHYwMeiAsdCin29mXzgV06Ups1zItvLCZzY4shGemHLlqMXsjZrhKk63fn25SzFqykSMFDg2_xSgDDoX1OeK34iyRtkZFLRN4",
		freshness: { score: 98, shelfLife: { min: 6, max: 8, unit: "day" } },
		goal: "Anemia Prevention & Energy Boost",
	},
	{
		id: "weight-loss-box",
		name: "Weight Loss Box",
		tag: "GOAL FOCUSED",
		tagColor: "secondary",
		price: 399,
		originalPrice: 480,
		subtitle: "Metabolism & Fiber",
		description:
			"Low-calorie, high-satiety produce including cucumbers, celery, green apples, and exotic sprouts.",
		itemsIncluded: [
			"English Cucumbers (500g)",
			"Fresh Celery Stalks (250g)",
			"Granny Smith Apples (4 pcs)",
			"Mixed Alfalfa & Bean Sprouts (200g)",
			"Chia Seed Pack (100g)",
		],
		image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBjK-hpNg7VGkLvI78oHtwmsUmcBaRXSmpZxOy63YV3_pb803ft1Fdv2I6sW1t3hbBwJQtXRYCu0wvBm7lICrEZs4Do2MquJ5cUnZkm0yY6FnIwXj1mJ3nD4tdv4CTid8LsX-g_4h8I-LhlOQr-CEnSwF704m8U-W8JUj-VNPVYEzRmwnqYFgY64fR2IDD8U0Lvq0BTjqNNDC1Czb3BQvdpCv-l5ty1c5-lFPZ1yyEPV9kPUW-Gdp7w",
		freshness: { score: 96, shelfLife: { min: 5, max: 7, unit: "day" } },
		goal: "Satiety & Metabolism Boosting",
	},
	{
		id: "diabetic-care-box",
		name: "Diabetic Care Box",
		tag: "DOCTOR APPROVED",
		tagColor: "primary",
		price: 549,
		originalPrice: 650,
		subtitle: "Low Glycemic Index Focus",
		description:
			"Bitter gourd, methi greens, raw papaya, jamun, and fiber-dense vegetables curated for glycemic stability.",
		itemsIncluded: [
			"Bitter Gourd / Karela (400g)",
			"Fresh Methi Leaves (1 bunch)",
			"Raw Papaya (1 pc)",
			"Indian Jamun / Black Plum (250g)",
			"Broccoli Florets (300g)",
		],
		image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800",
		freshness: { score: 97, shelfLife: { min: 5, max: 6, unit: "day" } },
		goal: "Blood Sugar Balance & Glycemic Control",
	},
	{
		id: "glowing-skin-box",
		name: "Glowing Skin Box",
		tag: "ANTIOXIDANT RICH",
		tagColor: "secondary",
		price: 449,
		originalPrice: 520,
		subtitle: "Hydration & Vitamin C",
		description:
			"Carrots, ripe tomatoes, avocados, kiwis, and berry blends packed with natural collagen boosters.",
		itemsIncluded: [
			"Red Carrots (500g)",
			"Vine Tomatoes (500g)",
			"Hass Avocado (2 pcs)",
			"Zespri Kiwis (3 pcs)",
			"Fresh Mint & Lemon",
		],
		image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=800",
		freshness: { score: 99, shelfLife: { min: 7, max: 9, unit: "day" } },
		goal: "Skin Hydration & Cell Renewal",
	},
];

export const INDIVIDUAL_PRODUCTS: Product[] = [
	// Fruits
	{
		pid: "p1",
		name: "Alphonso Mangoes (Ratnagiri)",
		description:
			"Naturally tree-ripened sweet Ratnagiri Alphonso mangoes direct from GI-tagged coastal orchards. Rich in aroma, velvety texture, and intense natural sweetness without chemical carbide ripening.",

		pricing: {
			price: 349,
			originalPrice: 420,
			unit: "1 Dozen",
		},

		media: {
			image: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800",
				"https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?auto=format&fit=crop&q=80&w=800",
				"https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: {
			score: 99,
			shelfLife: { min: 4, max: 6, unit: "day" },
		},

		nutrition: {
			highlights: [
				"Rich in Vitamin C",
				"High Fiber",
				"Beta Carotene",
				"Potassium",
			],
			storageInstructions:
				"Store at room temperature until fragrant & soft. Refrigerate after fully ripe.",
		},

		category: {
			type: "fruits",
			label: "Fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["vitamin c", "glowing skin", "energy"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: true,
			recommended: true,
		},

		tag: "Seasonal",

		source: {
			farm: "Ratnagiri GI-Tagged Orchards",
		},

		reviews: {
			rating: 4.9,
			count: 248,
		},
	},
	{
		pid: "p3",
		name: "Ruby Red Pomegranate",
		description:
			"Juicy, deep red arils rich in antioxidants for blood health and cellular rejuvenation. Carefully harvested at peak maturity.",
		tag: "Bestseller",

		pricing: { price: 189, originalPrice: 220, unit: "1 kg" },

		media: {
			image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1541344999736-83eca272f6fc?auto=format&fit=crop&q=80&w=800",
				"https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: {
			score: 97,
			shelfLife: {
				count: 10,
				unit: "day",
			},
		},

		nutrition: {
			highlights: ["Polyphenols", "Vitamin C", "Potassium", "Iron Boost"],
			storageInstructions:
				"Keep whole fruit in ambient dry area or deseed and refrigerate arils in an airtight container up to 7 days.",
		},

		category: {
			label: "Fruits",
			type: "fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["iron", "hemoglobin", "blood", "antioxidants"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: true,
			recommended: true,
		},

		source: {
			farm: "Solapur Organic Orchards",
		},

		reviews: {
			rating: 4.8,
			count: 182,
		},
	},
	{
		pid: "p5",
		name: "Nagpur Organic Oranges",
		description:
			"Famous Nagpur sweet & tangy citrus packed with natural Vitamin C. Handpicked from local Katol & Kalameshwar groves.",
		tag: "Local Farm",

		pricing: { price: 120, originalPrice: 150, unit: "1 kg" },

		media: {
			image: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=800",
				"https://images.unsplash.com/photo-1582979512210-99b6a53386f9?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 98, shelfLife: { count: 7, unit: "day" } },

		nutrition: {
			highlights: ["Vitamin C", "Hydration", "Flavonoids", "Fiber"],
			storageInstructions:
				"Keep in a cool dry basket or refrigerate for prolonged juicy freshness.",
		},

		category: {
			label: "Fruits",
			type: "fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["immunity", "vitamin c", "skin"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: true,
			recommended: true,
		},

		source: { farm: "Katol Citrus Orchards, Nagpur" },

		reviews: { rating: 4.9, count: 310 },
	},
	{
		pid: "p6",
		name: "Granny Smith Green Apples",
		description:
			"Crisp, tart green apples excellent for glycemic management, weight loss, and digestion.",
		tag: "Goal Focused",

		pricing: {
			price: 210,
			originalPrice: 250,
			unit: "4 pcs (~600g)",
		},

		media: {
			image: "https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 96, shelfLife: { count: 12, unit: "day" } },

		nutrition: {
			highlights: ["Pectin Fiber", "Low GI", "Metabolism Boost"],
			storageInstructions:
				"Refrigerate in crisper drawer to maintain optimal crispness.",
		},

		category: {
			label: "Fruits",
			type: "fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["weight loss", "diabetes", "low gi", "fiber"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			recommended: true,
			popular: false,
		},

		source: { farm: "Kinnaur Cold Orchards" },

		reviews: { rating: 4.7, count: 94 },
	},

	// Vegetables
	{
		pid: "p2",
		name: "Hydroponic Baby Spinach",
		description:
			"Zero-pesticide, crisp baby spinach leaves harvested daily in temperature-controlled hydroponic farms in Nagpur.",
		tag: "Pesticide Free",

		pricing: {
			price: 69,
			originalPrice: 85,
			unit: "200g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800",
				"https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 98, shelfLife: { count: 5, unit: "day" } },

		nutrition: {
			highlights: ["Iron", "Folate", "Vitamin K", "Magnesium"],
			storageInstructions:
				"Store sealed in original breathable pack inside refrigerator crisper (2-5°C).",
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: true,
			recommended: true,
		},

		category: {
			type: "vegetables",
			label: "Vegetables",
			icon: "leafy-green",
			image: "/categories/vegetables.jpg",
			healthTags: ["iron", "hemoglobin", "greens"],
		},

		source: { farm: "Nagpur GreenTech Hydroponics" },

		reviews: { rating: 4.9, count: 156 },
	},
	{
		pid: "p7",
		name: "Vine-Ripened Cherry Tomatoes",
		description:
			"Bursting with natural sweetness and lycopene, grown in local greenhouse facilities without synthetic pesticides.",
		tag: "Farm Selected",

		pricing: {
			price: 85,
			originalPrice: 110,
			unit: "250g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 99, shelfLife: { count: 6, unit: "day" } },

		nutrition: {
			highlights: ["Lycopene", "Vitamin C", "Heart Health"],
			storageInstructions:
				"Store at room temperature out of direct sunlight for maximum flavor.",
		},

		category: {
			type: "vegetables",
			label: "Vegetables",
			icon: "leafy-green",
			image: "/categories/vegetables.jpg",
			healthTags: ["glowing skin", "heart health"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: false,
			recommended: true,
		},

		source: { farm: "Mihan Agri-Tech Greenhouse" },

		reviews: { rating: 4.8, count: 88 },
	},
	{
		pid: "p8",
		name: "Organic Red Carrots",
		description:
			"Sweet Indian red carrots ideal for juicing, salads, or traditional cooking. Packed with vision-boosting Beta Carotene.",
		tag: "Fresh Harvest",

		pricing: {
			price: 55,
			originalPrice: 70,
			unit: "500g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1598170845058-12ef4a457939?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 97, shelfLife: { count: 8, unit: "day" } },

		nutrition: {
			highlights: [
				"Vitamin A",
				"Beta Carotene",
				"Eye Health",
				"Dietary Fiber",
			],
			storageInstructions:
				"Trim tops and keep in refrigerator drawer wrapped in towel.",
		},

		category: {
			type: "vegetables",
			label: "Vegetables",
			icon: "leafy-green",
			image: "/categories/vegetables.jpg",
			healthTags: ["glowing skin", "vision", "juicing"],
		},

		availability: {
			inStock: true,
			isDeactivated: false,
			popular: false,
			recommended: false,
		},

		source: { farm: "Saoner Local Farm" },

		reviews: { rating: 4.7, count: 64 },
	},
	{
		pid: "p9",
		name: "Karela / Bitter Gourd",
		description:
			"Doctor recommended firm bitter gourd for natural blood sugar regulation and liver health.",
		tag: "Doctor Approved",

		pricing: {
			price: 48,
			originalPrice: 60,
			unit: "400g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1628773822503-3f3a9ff393a6?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 96, shelfLife: { count: 5, unit: "day" } },

		nutrition: {
			highlights: ["Charantin", "Polypeptide-p", "Low GI"],
			storageInstructions:
				"Refrigerate in a perforated plastic bag up to 5 days.",
		},

		category: {
			type: "vegetables",
			label: "Vegetables",
			icon: "leafy-green",
			image: "/categories/vegetables.jpg",
			healthTags: ["diabetes", "low gi", "blood sugar"],
		},

		availability: {
			inStock: true,
			isDeactivated: false,
			popular: false,
			recommended: false,
		},

		source: { farm: "Umred Organic Valley" },

		reviews: { rating: 4.6, count: 52 },
	},

	// Ready to Eat / Ready to Cook
	{
		pid: "p4",
		name: "Organic Tender Coconut",
		description:
			"Naturally chilled coconut water for instant electrolyte replenishment. Easy-open straw notch included.",

		pricing: {
			price: 65,
			originalPrice: 80,
			unit: "1 pc (400ml water)",
		},

		media: {
			image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 100, shelfLife: { count: 7, unit: "day" } },
		tag: "Hydration",

		nutrition: {
			highlights: [
				"Electrolytes",
				"Potassium",
				"Low Sodium",
				"Natural Isotonic",
			],
			storageInstructions:
				"Keep refrigerated for optimum refreshing chill.",
		},

		category: {
			type: "fruits",
			label: "Fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["hydration", "recovery", "energy"],
		},

		availability: {
			inStock: true,
			popular: true,
			isDeactivated: false,
			recommended: false,
		},

		source: { farm: "Konkan Coastal Groves" },

		reviews: { rating: 5.0, count: 412 },
	},
	{
		pid: "p10",
		name: "Protein Sprouts Trio Bowl",
		description:
			"Hygienically sprouted Mung, Chana, and Alfalfa blend ready for instant high-protein breakfast salads.",
		tag: "High Protein",

		pricing: {
			price: 75,
			originalPrice: 90,
			unit: "200g Ready Bowl",
		},

		media: {
			image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 98, shelfLife: { count: 3, unit: "day" } },

		nutrition: {
			highlights: ["Plant Protein", "Active Enzymes", "Digestive Fiber"],
			storageInstructions:
				"Must be kept strictly refrigerated between 2-4°C.",
		},

		category: {
			type: "fruits",
			label: "Fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["weight loss", "protein", "digestion"],
		},

		availability: {
			isDeactivated: false,
			popular: false,
			inStock: true,
			recommended: true,
		},

		source: { farm: "Greeno Central Kitchen, Nagpur" },

		reviews: { rating: 4.8, count: 119 },
	},

	// Premium Produce
	{
		pid: "p11",
		name: "Hass Avocados (Imported)",
		description:
			"Creamy, buttery Hass avocados packed with healthy monounsaturated fats for cardiovascular & skin nutrition.",
		tag: "Premium",

		pricing: {
			price: 280,
			originalPrice: 340,
			unit: "2 pcs (~350g)",
		},

		media: {
			image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=600",
			images: [
				"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&q=80&w=800",
			],
		},

		freshness: { score: 98, shelfLife: { min: 5, max: 7, unit: "day" } },

		nutrition: {
			highlights: ["Omega-3 Fats", "Vitamin E", "Potassium", "Folate"],
			storageInstructions:
				"Ripen at room temp until slightly soft, then refrigerate up to 5 days.",
		},

		category: {
			type: "fruits",
			label: "Fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["glowing skin", "heart health", "keto"],
		},

		availability: {
			isDeactivated: false,
			inStock: true,
			popular: true,
			recommended: true,
		},

		source: { farm: "Cold-Chain Air Import" },

		reviews: { rating: 4.9, count: 175 },
	},
	{
		pid: "p12",
		name: "Blueberries Pack (Fresh)",
		description:
			"Superfood blueberries rich in brain-boosting anthocyanin antioxidants and Vitamin C.",
		tag: "Superfood",

		pricing: {
			price: 299,
			originalPrice: 360,
			unit: "125g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 97, shelfLife: { count: 7, unit: "day" } },

		nutrition: {
			highlights: ["Anthocyanins", "Brain Health", "Vitamin C"],
			storageInstructions:
				"Store unwashed in original clamshell container in refrigerator.",
		},

		category: {
			type: "fruits",
			label: "Fruits",
			icon: "citrus",
			image: "/categories/fruits.jpg",
			healthTags: ["antioxidants", "brain health", "glowing skin"],
		},

		availability: {
			inStock: true,
			isDeactivated: false,
			popular: false,
			recommended: false,
		},

		source: { farm: "Nilgiri High Altitude Farms" },

		reviews: { rating: 4.8, count: 96 },
	},

	// Bouquets
	{
		pid: "p13",
		name: "Aromatic Herb & Floral Bouquet",
		description:
			"Handpicked fresh Rosemary, Italian Basil, Peppermint, and edible flower sprigs for culinary infusion & aromatherapy.",
		tag: "Artisanal",

		pricing: {
			price: 199,
			originalPrice: 240,
			unit: "1 Hand-Tied Bunch",
		},

		media: {
			image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 99, shelfLife: { count: 5, unit: "day" } },

		nutrition: {
			highlights: ["Essential Oils", "Stress Relief", "Culinary Grade"],
			storageInstructions:
				"Place stems in a glass with 1 inch of water on kitchen counter.",
		},

		category: {
			type: "flowers",
			label: "Flowers",
			icon: "flower-2",
			image: "/categories/flowers.jpg",
			healthTags: ["wellness", "culinary", "aromatherapy"],
		},

		availability: {
			inStock: true,
			recommended: true,
			isDeactivated: false,
			popular: false,
		},

		source: { farm: "Nagpur Herb Garden" },

		reviews: { rating: 4.9, count: 78 },
	},

	// Immunity
	{
		pid: "p14",
		name: "Wild Turmeric & Ginger Root Trio",
		description:
			"Fresh raw Lakadong turmeric and organic ginger roots for daily anti-inflammatory wellness shots.",
		tag: "Immunity Boost",

		pricing: {
			price: 89,
			originalPrice: 110,
			unit: "300g Pack",
		},

		media: {
			image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=600",
		},

		freshness: { score: 99, shelfLife: { count: 14, unit: "day" } },

		nutrition: {
			highlights: ["Curcumin", "Gingerol", "Anti-inflammatory"],
			storageInstructions:
				"Keep dry at ambient temperature or store in paper bag in fridge.",
		},

		category: {
			type: "vegetables",
			label: "Vegetables",
			icon: "leafy-green",
			image: "/categories/vegetables.jpg",
			healthTags: ["immunity", "anti-inflammatory", "wellness"],
		},

		availability: {
			inStock: true,
			popular: true,
			isDeactivated: false,
			recommended: false,
		},

		source: { farm: "Meghalaya Organic Co-op" },

		reviews: { rating: 4.9, count: 142 },
	},
];

export const NAGPUR_AREAS = [
	{ name: "Main City", isAvailable: true, pincode: "440001" },
	{ name: "Khamla", isAvailable: true, pincode: "440025" },
	{ name: "Gokulpeth", isAvailable: true, pincode: "440010" },
	{ name: "Ramdaspeth", isAvailable: true, pincode: "440010" },
	{ name: "Sadar", isAvailable: true, pincode: "440001" },
	{ name: "Civil Lines", isAvailable: true, pincode: "440001" },
	{ name: "Dharampeth", isAvailable: true, pincode: "440010" },
	{ name: "Besa", isAvailable: false, pincode: "440037" },
	{ name: "Manish Nagar", isAvailable: false, pincode: "440015" },
	{ name: "Wardha Road", isAvailable: true, pincode: "440015" },
] as const;
