import z from "zod";
import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { ProductSchema } from "../index.type";

export namespace CartSchema {
	export const Quantity = z.number().int().positive();
	export const Cart = z.object({
		pid: z.string().min(1),
		product: ProductSchema.Product,
		quantity: Quantity,
		createdAt: z.any(),
	});

	export const CartToOrder = z
		.array(
			Cart.pick({
				pid: true,
				quantity: true,
				product: true,
			}),
		)
		.nonempty()
		.nonoptional();
}

export interface Cart {
	pid: DocID;
	product: z.infer<typeof ProductSchema.Product>;
	quantity: z.infer<typeof CartSchema.Quantity>;
	createdAt: FieldValue;
}
