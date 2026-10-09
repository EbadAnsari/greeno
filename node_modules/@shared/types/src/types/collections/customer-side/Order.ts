import { Vomit } from "../../../utility";
import { DeliveryAddress } from "./DeliveryAddress";
import { CartItem } from "./Profile";

export interface OrderItem extends Vomit<CartItem, "addedAt"> {}

export interface Order {
	oid: string;
	customerId?: string;
	items: OrderItem[];
	subtotal: number;
	discount: number;
	couponCode?: string;
	deliveryFee: number;
	total: number;
	address: DeliveryAddress;
	deliverySlot: string;
	paymentMethod: "UPI" | "Card" | "COD";
	status: "PLACED" | "PREPARING" | "OUT_FOR_DELIVERY" | "DELIVERED";
	createdAt: string;
	estimatedDelivery: string;
}
