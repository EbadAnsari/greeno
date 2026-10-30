export namespace ProductsType {
	export interface Pricing {
		price: number;
		unit: string;

		originalPrice?: number;
	}

	export interface Media {
		image: string;

		images?: string[];
	}

	export interface Freshness {
		score: number;
		shelfLife: ProductsType.Life;
	}

	export type Life = {
		unit: "day" | "month";
	} & ({ min: number; max: number } | { count: number });
}

export interface Product {
	pid: string;
	name: string;
	description: string;
	tag?: string;

	pricing: ProductsType.Pricing;

	media: ProductsType.Media;

	freshness: ProductsType.Freshness;

	nutrition?: {
		highlights?: string[];
		storageInstructions?: string;
	};

	category: {
		name: string;
		type?:
			| "vegetable"
			| "fruit"
			| "ready"
			| "premium"
			| "bouquet"
			| "immunity";
		healthTags?: string[];
	};

	availability: {
		inStock: boolean;
		popular?: boolean;
		recommended?: boolean;
		isDeactivated?: boolean;
	};

	source?: {
		farm?: string;
	};

	reviews?: {
		rating?: number;
		count?: number;
	};
}
