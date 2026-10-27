import { ProductsType } from "@shared/types";

export interface Product {
	id: string;
	name: string;
	category: string;
	price: number;
	originalPrice?: number;
	unit: string;
	image: string;
	freshnessScore: number; // e.g. 98
	expectedShelfLife: string; // e.g. "5-7 Days"
	description: string;
	tag?: string; // "Bestseller", "Goal Focused", "Doctor Approved", "New"
	nutritionHighlights?: string[];
	inStock: boolean;
	isPopular?: boolean;
	isRecommended?: boolean;
	healthTags?: string[];
	productType?:
		| "vegetable"
		| "fruit"
		| "ready"
		| "premium"
		| "bouquet"
		| "immunity";
	storageInstructions?: string;
	farmSource?: string;
	rating?: number;
	reviewsCount?: number;
	images?: string[];
}

export interface HealthBox {
	id: string;
	name: string;
	tag: string;
	tagColor: "primary" | "secondary" | "accent";
	price: number;
	originalPrice?: number;
	subtitle: string;
	description: string;
	itemsIncluded: string[];
	image: string;
	freshness: ProductsType.Freshness;
	goal: string;
}

export interface CartItem {
	product: Product | HealthBox;
	type?: "product" | "box";
	quantity: number;
}

export interface Category {
	category:
		| "all"
		| "ready"
		| "fresh"
		| "premium"
		| "boxes"
		| "bouquets"
		| "immunity";
	name: string;
	icon: string;
	colorClass?: string;
}

export interface LocationArea {
	name: string;
	isAvailable: boolean;
	pincode?: string;
}

export interface Address {
	id: string;
	fullName: string;
	mobileNumber: string;
	houseBuilding: string;
	streetArea: string;
	landmark?: string;
	city: string;
	pincode: string;
	type: "Home" | "Work" | "Other";
	isDefault?: boolean;
}

export interface Order {
	id: string;
	customerId?: string;
	items: CartItem[];
	subtotal: number;
	discount: number;
	couponCode?: string;
	deliveryFee: number;
	total: number;
	address: Address;
	deliverySlot: string;
	paymentMethod: "UPI" | "Card" | "COD";
	status: "PLACED" | "PREPARING" | "OUT_FOR_DELIVERY" | "DELIVERED";
	createdAt: string;
	estimatedDelivery: string;
}

export interface UserProfile {
	uid?: string;
	fullName?: string;
	mobileNumber?: string;
	email?: string;
	photoURL?: string;
	dateOfBirth?: string;
	primaryHealthGoal?: string;
	currentArea?: string;
	createdAt?: string;
}

export interface CustomerNotification {
	id: string;
	title: string;
	message: string;
	time: string;
	isRead: boolean;
	type: "order" | "harvest" | "delivery" | "promo";
}

export interface AiNutritionistResponse {
	reply: string;
	recommendedBoxes: string[];
	recommendedItems: string[];
	keyNutrients?: string[];
	quickTip?: string;
}
