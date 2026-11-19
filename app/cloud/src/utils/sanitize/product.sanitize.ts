import { Product, Vomit } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";

const VALID_CATEGORY_TYPES = [
	"vegetable",
	"fruit",
	"ready",
	"premium",
	"bouquet",
	"immunity",
] as const;

export function sanitizeProduct(
	payload: Product | Partial<Product> | Vomit<Product, "pid">,
	isUpdate: boolean = false,
): Vomit<Product, "pid"> {
	if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
		throw ServerError.invalidArgument("Product payload must be an object.");
	}

	const sanitized: Partial<Vomit<Product, "pid">> = {};

	// 1. Name
	if (!isUpdate || payload.name !== undefined) {
		if (typeof payload.name !== "string" || !payload.name.trim()) {
			throw ServerError.invalidArgument("Product 'name' is required.");
		}
		sanitized.name = payload.name.trim();
	}

	// 2. Description
	if (!isUpdate || payload.description !== undefined) {
		if (
			typeof payload.description !== "string" ||
			!payload.description.trim()
		) {
			throw ServerError.invalidArgument(
				"Product 'description' is required.",
			);
		}
		sanitized.description = payload.description.trim();
	}

	// 3. Tag (optional)
	if (payload.tag !== undefined) {
		if (typeof payload.tag !== "string") {
			throw ServerError.invalidArgument(
				"Product 'tag' must be a string.",
			);
		}
		sanitized.tag = payload.tag.trim();
	}

	// 4. Pricing
	if (!isUpdate || payload.pricing !== undefined) {
		if (!payload.pricing || typeof payload.pricing !== "object") {
			throw ServerError.invalidArgument(
				"Product 'pricing' object is required.",
			);
		}

		const price = Number(payload.pricing.price);
		if (
			typeof payload.pricing.price !== "number" ||
			isNaN(price) ||
			price <= 0
		)
			throw ServerError.invalidArgument(
				"Product 'pricing.price' must be a positive number.",
			);

		const unit = payload.pricing.unit;

		if (typeof payload.pricing.unit !== "string" || !unit.trim())
			throw ServerError.invalidArgument(
				"Product 'pricing.unit' string is required.",
			);

		let originalPrice = payload.pricing.originalPrice;
		if (originalPrice !== undefined && originalPrice !== null) {
			const parsedOriginalPrice = Number(payload.pricing.originalPrice);
			if (isNaN(parsedOriginalPrice) || parsedOriginalPrice < 0)
				throw ServerError.invalidArgument(
					"Product 'pricing.originalPrice' must be a valid non-negative number.",
				);
			originalPrice = parsedOriginalPrice;
		}

		sanitized.pricing = {
			price,
			unit,
			originalPrice,
		};
	}

	// 5. Media
	if (!isUpdate || payload.media !== undefined) {
		if (!payload.media || typeof payload.media !== "object") {
			throw ServerError.invalidArgument(
				"Product 'media' object is required.",
			);
		}

		if (
			typeof payload.media.image !== "string" ||
			!payload.media.image.trim()
		) {
			throw ServerError.invalidArgument(
				"Product 'media.image' URL string is required.",
			);
		}

		let images: string[] | undefined = undefined;
		if (payload.media.images !== undefined) {
			if (!Array.isArray(payload.media.images)) {
				throw ServerError.invalidArgument(
					"Product 'media.images' must be an array of strings.",
				);
			}
			images = payload.media.images
				.filter((img: unknown) => typeof img === "string" && img.trim())
				.map((img: string) => img.trim());
		}

		sanitized.media = {
			image: payload.media.image.trim(),
			...(images ? { images } : {}),
		};
	}

	// 6. Freshness
	if (!isUpdate || payload.freshness !== undefined) {
		if (!payload.freshness || typeof payload.freshness !== "object")
			throw ServerError.invalidArgument(
				"Product 'freshness' object is required.",
			);

		const score = Number(payload.freshness.score);
		if (
			payload.freshness.score !== undefined &&
			(typeof payload.freshness.score !== "number" ||
				isNaN(score) ||
				score < 0 ||
				score > 100)
		)
			throw ServerError.invalidArgument(
				"Product 'freshness.score' must be a number between 0 and 100.",
			);

		if (
			!payload.freshness.shelfLife ||
			typeof payload.freshness.shelfLife !== "object"
		)
			throw ServerError.invalidArgument(
				"Product 'freshness.shelfLife' object is required.",
			);

		const unit = payload.freshness.shelfLife.unit;
		if (unit !== "day" && unit !== "month")
			throw ServerError.invalidArgument(
				"Product 'freshness.shelfLife.unit' must be either 'day' or 'month'.",
			);

		let shelfLife: any;
		if ("count" in payload.freshness.shelfLife) {
			const count = Number(payload.freshness.shelfLife.count);
			if (isNaN(count) || count < 1)
				throw ServerError.invalidArgument(
					"Product 'freshness.shelfLife.count' must be at least 1.",
				);

			shelfLife = { unit, count };
		} else {
			const min = Number(payload.freshness.shelfLife.min);
			const max = Number(payload.freshness.shelfLife.max);
			if (isNaN(min) || isNaN(max) || min < 1 || max < min)
				throw ServerError.invalidArgument(
					"Product 'freshness.shelfLife' min and max must be valid numbers (min >= 1, max >= min).",
				);

			shelfLife = { unit, min, max };
		}

		sanitized.freshness = {
			score: isNaN(score) ? 95 : score,
			shelfLife,
		};
	}

	// 7. Category
	if (!isUpdate || payload.category !== undefined) {
		if (!payload.category || typeof payload.category !== "object")
			throw ServerError.invalidArgument(
				"Product 'category' object is required.",
			);

		if (
			typeof payload.category.name !== "string" ||
			!payload.category.name.trim()
		)
			throw ServerError.invalidArgument(
				"Valid category 'name' is required.",
			);

		if (
			payload.category.type !== undefined &&
			!VALID_CATEGORY_TYPES.includes(payload.category.type)
		)
			throw ServerError.invalidArgument(
				`Category 'type' must be one of: ${VALID_CATEGORY_TYPES.join(", ")}.`,
			);

		let healthTags: string[] | undefined = undefined;
		if (payload.category.healthTags !== undefined) {
			if (!Array.isArray(payload.category.healthTags))
				throw ServerError.invalidArgument(
					"Category 'healthTags' must be an array of strings.",
				);
			healthTags = payload.category.healthTags
				.filter((tag: unknown) => typeof tag === "string" && tag.trim())
				.map((tag: string) => tag.trim());
		}

		// TODO
		sanitized.category = {
			name: payload.category.name,
			type: payload.category.type,
			healthTags: payload.category.healthTags,
			// ...(payload.category.type ? { type: payload.category.type } : {}),
			// ...(healthTags ? { healthTags } : {}),
		};
	}

	// 8. Availability
	if (!isUpdate || payload.availability !== undefined) {
		if (payload.availability !== undefined) {
			if (
				!payload.availability ||
				typeof payload.availability !== "object" ||
				Array.isArray(payload.availability)
			)
				throw ServerError.invalidArgument(
					"Product 'availability' must be an object.",
				);

			sanitized.availability = {
				inStock:
					payload.availability.inStock !== undefined
						? Boolean(payload.availability.inStock)
						: true,
				popular: Boolean(payload.availability.popular),
				recommended: Boolean(payload.availability.recommended),
				isDeactivated: Boolean(payload.availability.isDeactivated),
			};
		} else if (!isUpdate)
			sanitized.availability = {
				inStock: true,
				popular: false,
				recommended: false,
				isDeactivated: false,
			};
	}

	// 9. Nutrition (optional)
	if (payload.nutrition !== undefined) {
		if (
			!payload.nutrition ||
			typeof payload.nutrition !== "object" ||
			Array.isArray(payload.nutrition)
		)
			throw ServerError.invalidArgument(
				"Product 'nutrition' must be an object.",
			);

		let highlights: string[] | undefined = undefined;
		if (payload.nutrition.highlights !== undefined) {
			if (!Array.isArray(payload.nutrition.highlights))
				throw ServerError.invalidArgument(
					"Nutrition 'highlights' must be an array of strings.",
				);
			highlights = payload.nutrition.highlights
				.filter((h: unknown) => typeof h === "string" && h.trim())
				.map((h: string) => h.trim());
		}

		let storageInstructions: string | undefined = undefined;
		if (payload.nutrition.storageInstructions !== undefined) {
			if (typeof payload.nutrition.storageInstructions !== "string")
				throw ServerError.invalidArgument(
					"Nutrition 'storageInstructions' must be a string.",
				);
			storageInstructions = payload.nutrition.storageInstructions.trim();
		}

		sanitized.nutrition = {
			...(highlights ? { highlights } : {}),
			...(storageInstructions !== undefined
				? { storageInstructions }
				: {}),
		};
	}

	// 10. Source (optional)
	if (payload.source !== undefined) {
		if (
			!payload.source ||
			typeof payload.source !== "object" ||
			Array.isArray(payload.source)
		)
			throw ServerError.invalidArgument(
				"Product 'source' must be an object.",
			);

		let farm: string | undefined = undefined;
		if (payload.source.farm !== undefined) {
			if (typeof payload.source.farm !== "string")
				throw ServerError.invalidArgument(
					"Product source 'farm' must be a string.",
				);
			farm = payload.source.farm.trim();
		}

		// TODO
		sanitized.source = {
			farm: payload.source.farm,
			// ...(farm ? { farm } : {}),
		};
	}

	return sanitized as Vomit<Product, "pid">;
}
