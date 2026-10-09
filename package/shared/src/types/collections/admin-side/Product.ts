export namespace ProductsComponent {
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
		shelfLife: ProductsComponent.Life;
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

	pricing: ProductsComponent.Pricing;

	media: ProductsComponent.Media;

	freshness: ProductsComponent.Freshness;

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
	};

	source?: {
		farm?: string;
	};

	reviews?: {
		rating?: number;
		count?: number;
	};
}
