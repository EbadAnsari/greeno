import { z } from "zod";
import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { AddressSchema } from "./Address.type";
import { CartSchema } from "./Cart.type";

export namespace OrderType {
	export enum Status {
		Placed = "placed",
		Preparing = "preparing",
		Shipped = "shipped",
		OutForDelivery = "out-for-delivery",
		Delivered = "delivered",
		Cancelled = "cancelled",
	}

	export enum PaymentMethod {
		UPI = "upi",
		COD = "cod",
	}
}

export namespace OrderSchema {
	export const Item = CartSchema.CartToOrder;

	export const PaymentDetails = z
		.object({
			method: z.enum(OrderType.PaymentMethod),
			couponCode: z.string().optional(),
		})
		.strict();

	export const Pricing = z
		.object({
			totalAmount: z.number(),
			subTotal: z.number(),
			discount: z.number().optional(),
			deliveryFee: z.number().optional(),
		})
		.strict();

	export const DeliveryBoyDetails = z
		.object({
			uid: z.string(),
			fullName: z.string(),
			mobileNumber: z.string(),
			notes: z.string().optional(),
			otp: z.string().optional(),
		})
		.strict();

	export const DeliveryDetails = z
		.object({
			address: AddressSchema.Address,
			deliverySlot: z.string(),
			boy: DeliveryBoyDetails.nullable(),
			estimatedDelivery: z.string().optional(),
		})
		.strict();

	export const Order = z
		.object({
			oid: z.string().min(1),
			uid: z.string().min(1),
			items: CartSchema.CartToOrder,

			status: z.enum(OrderType.Status),
			paymentDetails: PaymentDetails,
			price: Pricing,
			delivery: DeliveryDetails,

			createdAt: z.any(),
		})
		.strict();

	export const PlaceOrder = Order.pick({
		items: true,
		delivery: true,
		paymentDetails: true,
	})
		.extend({
			delivery: DeliveryDetails.omit({
				boy: true,
				estimatedDelivery: true,
			}),
		})
		.strict();
}

export type PlaceOrder = z.infer<typeof OrderSchema.PlaceOrder>;

export namespace OrderType {
	export type Item = z.infer<typeof OrderSchema.Item>;
	export type PaymentDetails = z.infer<typeof OrderSchema.PaymentDetails>;
	export type Pricing = z.infer<typeof OrderSchema.Pricing>;
	export type DeliveryBoyDetails = z.infer<
		typeof OrderSchema.DeliveryBoyDetails
	>;
	export type DeliveryDetails = z.infer<typeof OrderSchema.DeliveryDetails>;
}

export interface Order {
	oid: DocID;
	uid: DocID;
	createdAt: FieldValue;
	items: OrderType.Item;
	delivery: OrderType.DeliveryDetails;

	status: OrderType.Status;

	paymentDetails: OrderType.PaymentDetails;

	price: OrderType.Pricing;

	deliveryBoyDetails?: OrderType.DeliveryBoyDetails;
}
