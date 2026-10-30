import { Product } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";

export function sanitizeProduct(
	payload: unknown,
	isUpdate: boolean = false,
): Partial<Product> {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument("Product payload must be an object.");

	const data = payload as Record<string, any>;

	// Validate name
	if (!isUpdate || data.name !== undefined)
		if (typeof data.name !== "string" || !data.name.trim())
			throw ServerError.invalidArgument("Product name is required.");

	// Validate pricing
	if (!isUpdate || data.pricing !== undefined)
		if (
			!data.pricing ||
			typeof data.pricing !== "object" ||
			typeof data.pricing.price !== "number" ||
			data.pricing.price < 0 ||
			typeof data.pricing.unit !== "string" ||
			!data.pricing.unit.trim()
		)
			throw ServerError.invalidArgument(
				"Valid pricing (positive price and unit string) is required.",
			);

	// Validate category
	if (!isUpdate || data.category !== undefined)
		if (
			!data.category ||
			typeof data.category !== "object" ||
			typeof data.category.name !== "string" ||
			!data.category.name.trim()
		)
			throw ServerError.invalidArgument(
				"Valid category name is required.",
			);

	const sanitized: Partial<Product> = {};

	if (data.name !== undefined) sanitized.name = String(data.name).trim();
	if (data.description !== undefined)
		sanitized.description = String(data.description).trim();
	if (data.tag !== undefined) sanitized.tag = String(data.tag).trim();

	if (data.pricing !== undefined)
		sanitized.pricing = {
			price: Number(data.pricing.price),
			unit: String(data.pricing.unit).trim(),
			originalPrice:
				typeof data.pricing.originalPrice === "number"
					? Number(data.pricing.originalPrice)
					: undefined,
		};

	if (data.media !== undefined)
		sanitized.media = {
			image:
				typeof data.media.image === "string"
					? data.media.image.trim()
					: "",
			images: Array.isArray(data.media.images)
				? data.media.images.map((img: any) => String(img).trim())
				: [],
		};

	if (data.freshness !== undefined)
		sanitized.freshness = {
			score:
				typeof data.freshness.score === "number"
					? data.freshness.score
					: 95,
			shelfLife: data.freshness.shelfLife || {
				unit: "day",
				min: 3,
				max: 7,
			},
		};

	if (data.category !== undefined)
		sanitized.category = {
			name: String(data.category.name).trim(),
			type: data.category.type,
			healthTags: Array.isArray(data.category.healthTags)
				? data.category.healthTags.map((t: any) => String(t).trim())
				: [],
		};

	if (data.availability !== undefined)
		sanitized.availability = {
			inStock: Boolean(data.availability.inStock),
			popular: Boolean(data.availability.popular),
			recommended: Boolean(data.availability.recommended),
			isDeactivated: Boolean(data.availability.isDeactivated),
		};

	if (data.nutrition !== undefined)
		sanitized.nutrition = {
			highlights: Array.isArray(data.nutrition.highlights)
				? data.nutrition.highlights.map((h: any) => String(h).trim())
				: [],
			storageInstructions:
				typeof data.nutrition.storageInstructions === "string"
					? data.nutrition.storageInstructions.trim()
					: "",
		};

	if (data.source !== undefined)
		sanitized.source = {
			farm:
				typeof data.source.farm === "string"
					? data.source.farm.trim()
					: undefined,
		};

	return sanitized;
}
