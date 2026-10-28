import { ProductsType } from "@shared/types";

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
