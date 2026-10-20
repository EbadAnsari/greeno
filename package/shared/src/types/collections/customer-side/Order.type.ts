import { FieldValue } from "../../../utils";
import { Address } from "./Address.type";
import { Cart } from "./Cart.type";

export namespace OrderType {
	export enum Status {
		PLACED = "PLACED",
		PREPARING = "PREPARING",
		OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
		DELIVERED = "DELIVERED",
	}

	export enum PaymentMethod {
		UPI = "UPI",
		Card = "Card",
		COD = "COD",
	}

	export interface Pricing {
		totalAmount: number;
		subtotal: number;

		discount: number;
		couponCode?: string;
		deliveryFee: number;

		paymentMethod: OrderType.PaymentMethod;
	}

	export interface DeliveryDetails {
		address: Address;
		deliverySlot: string;
		estimatedDelivery: string;
	}
}

export interface Order {
	oid: string;
	items: Cart[];

	status: OrderType.Status;

	price: OrderType.Pricing;

	deliveryDetails: OrderType.DeliveryDetails;

	createdAt: FieldValue;
}
