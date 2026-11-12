import { Vomit } from "../../../utility";
import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Profile } from "../index.type";
import { Address } from "./Address.type";
import { Cart } from "./Cart.type";

export namespace OrderType {
	export enum Status {
		PLACED = "PLACED",
		PREPARING = "PREPARING",
		SHIPPED = "SHIPPED",
		OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
		DELIVERED = "DELIVERED",
		CANCELLED = "CANCELLED",
	}

	export enum PaymentMethod {
		UPI = "UPI",
		Card = "Card",
		COD = "COD",
	}

	export interface Pricing {
		// including discount
		totalAmount: number;

		// excluding dicsount
		subTotal: number;

		// discount should be percentage on totalAmount
		discount: number;

		// delivery fee should be amount
		deliveryFee: number;

		couponCode?: string;
		paymentMethod: OrderType.PaymentMethod;
	}

	export interface DeliveryBoyDetails
		extends
			Pick<Profile.Profile["details"], "fullName" | "mobileNumber">,
			Pick<Profile.Profile, "uid"> {
		notes?: string;
		otp?: string;
	}

	export interface DeliveryDetails {
		address: Address;
		deliverySlot: string;
		estimatedDelivery: string;

		// TODO create delivery boy type
		boy: DeliveryBoyDetails;
	}
}

export interface Order {
	oid: DocID;
	uid: DocID;
	items: Vomit<Cart, "createdAt">[];

	status: OrderType.Status;
	price: OrderType.Pricing;

	delivery: OrderType.DeliveryDetails;

	createdAt: FieldValue;
}
