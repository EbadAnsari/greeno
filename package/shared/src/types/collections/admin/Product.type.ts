import z from "zod";
import { DocIDSchema } from "../../../utils/firestore.utils";

export namespace ProductSchema {
	export const Range = z.object({
		min: z.coerce
			.number()
			.min(1, "Shelf life min must be at least 1")
			.default(3),
		max: z.coerce
			.number()
			.min(1, "Shelf life max must be at least 1")
			.default(5),
	});

	export const Absolute = z.object({
		count: z.number(),
	});

	export const Life = z
		.object({
			unit: z.enum(["day", "month"]).default("day"),
		})
		.and(z.union([Range, Absolute]));

	export const Pricing = z.object({
		price: z.coerce
			.number()
			.min(0.01, "Selling price must be greater than 0"),
		unit: z.string().trim().min(1, "Unit is required"),
		originalPrice: z.coerce
			.number()
			.min(0, "Original price cannot be negative")
			.optional()
			.default(0),
	});

	export const Media = z.object({
		image: z.string().trim().min(1, "Image URL is required"),
		images: z.array(z.string().min(1)).optional(),
	});

	export const Freshness = z.object({
		score: z.coerce
			.number()
			.min(0, "Score must be between 0 and 100")
			.max(100, "Score must be between 0 and 100")
			.default(95),
		shelfLife: Life,
	});

	export const Nutrition = z
		.object({
			highlights: z.array(z.string()).optional(),
			storageInstructions: z.string().optional(),
		})
		.optional();

	export const Category = z.object({
		type: z.literal(["fruits", "vegetables", "flowers", "cut-veg"]),
		image: z.string().nonempty(),
		label: z.string().nonempty(),
		icon: z.string().nonempty(),
		colorClass: z.string().optional(),
		healthTags: z.array(z.string()).optional(),
	});

	export const Availability = z.object({
		inStock: z.boolean().default(true),
		popular: z.boolean().default(false),
		recommended: z.boolean().default(false),
		isDeactivated: z.boolean().default(false),
	});

	export const Source = z
		.object({
			farm: z.string().trim().optional().default(""),
		})
		.optional();

	export const Reviews = z
		.object({
			rating: z.number().optional(),
			count: z.number().int().nonnegative().optional(),
		})
		.optional();

	export const Product = z
		.object({
			pid: DocIDSchema,
			name: z.string().trim().nonempty("Product name is required"),
			description: z.string().trim().min(1, "Description is required"),
			tag: z.string().trim().optional().default(""),

			pricing: Pricing,
			media: Media,
			freshness: Freshness,
			nutrition: Nutrition.optional(),

			category: Category,

			availability: Availability,

			source: Source.optional(),

			reviews: Reviews.optional(),
		})
		.strict();

	export const Create = Product.pick({
		name: true,
		description: true,
		tag: true,
		pricing: true,
		media: true,
		freshness: true,
		category: true,
		availability: true,
		nutrition: true,
		source: true,
	}).strict();

	export const Update = z
		.deepPartial(Product)
		.extend({ pid: DocIDSchema })
		.nonempty({
			pid: true,
		})
		.strict();

	export namespace Types {
		export interface Product extends z.infer<typeof Product> {}
		export interface Create extends z.infer<typeof Create> {}
		export interface Update extends z.infer<typeof Update> {}
	}
}

export namespace ProductsType {
	interface Range {
		min: number;
		max: number;
	}

	interface Absolute {
		count: number;
	}

	export type Pricing = z.infer<typeof ProductSchema.Pricing>;

	export type Media = z.infer<typeof ProductSchema.Media>;

	export type Freshness = z.infer<typeof ProductSchema.Freshness>;

	export type Life = z.infer<typeof ProductSchema.Life>;

	export type Nutrition = z.infer<typeof ProductSchema.Nutrition>;

	export type Category = z.infer<typeof ProductSchema.Category>;

	export type Availability = z.infer<typeof ProductSchema.Availability>;

	export type Source = z.infer<typeof ProductSchema.Source>;
	export type Reviews = z.infer<typeof ProductSchema.Reviews>;
}

export interface Product {
	pid: string;
	name: string;
	description: string;
	// TODO optional but issue with optional in placeOrder sanitize
	tag: string;

	pricing: ProductsType.Pricing;

	media: ProductsType.Media;

	freshness: ProductsType.Freshness;

	nutrition?: ProductsType.Nutrition;

	category: ProductsType.Category;

	availability: ProductsType.Availability;

	source?: ProductsType.Source;
	reviews?: ProductsType.Reviews;
}
