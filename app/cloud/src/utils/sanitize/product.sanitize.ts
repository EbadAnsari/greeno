import { DeepPartial, Product, ProductSchema } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

const VALID_CATEGORY_TYPES = [
	"vegetable",
	"fruit",
	"ready",
	"premium",
	"bouquet",
	"immunity",
] as const;

export function sanitizeProduct<
	Update extends boolean,
	Return = Update extends false
		? ProductSchema.Types.Create
		: ProductSchema.Types.Update,
>(product: Partial<Product> | DeepPartial<Product>, isUpdate: Update): Return {
	const schema = isUpdate ? ProductSchema.Update : ProductSchema.Create;
	const result = schema.safeParse(product);

	if (!result.success) {
		logger.error(`Address validation failed for: aid #${product.pid}`, {
			issues: result.error.issues.map((issue) => ({
				path: issue.path.join("."),
				message: issue.message,
				code: issue.code,
			})),
		});
		throw ServerError.invalidArgument("Invalid address data");
	}
	return result.data as Return;
}
