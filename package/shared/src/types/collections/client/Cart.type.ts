import z from "zod";
import { DocIDSchema } from "../../../utils/firestore.utils";
import { ProductSchema } from "../index.type";

export namespace CartSchema {
	export const Quantity = z.number().int().positive();
	export const Cart = z.object({
		pid: DocIDSchema,
		product: ProductSchema.Product,
		quantity: Quantity,
		createdAt: z.any(),
	});
}

export interface Cart extends z.infer<typeof CartSchema.Cart> {}
