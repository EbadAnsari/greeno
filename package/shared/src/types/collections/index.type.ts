import { DocID, FieldValue } from "@utils/firestore.utils";
import { AdminProfile } from "./admin/AdminProfile.type";
import { ClientProfile } from "./client/ClientProfile.type";
import { DeliveryBoyProfile } from "./delivery/DeliveryBoyProfile.type";

export * from "./admin/Product.type";

export * from "./client/Address.type";
export * from "./client/Cart.type";
export * from "./client/Order.type";
export * from "./client/Wishlist.type";

export * from "./delivery/DeliveryOrder.type";

export namespace Profile {
	export enum Type {
		DeliveryBoy = "delivery-boy",
		Client = "client",
		Admin = "admin",
	}

	export interface BaseProfile {
		uid: DocID; // delivery boy id (matches auth uid)
		fullName: string;
		mobileNumber: string;
		email?: string;
		photoURL?: string;
		dateOfBirth?: string;

		isBlocked?: boolean;

		createdAt?: FieldValue;
	}

	export interface Client extends ClientProfile {}

	export interface Admin extends AdminProfile {}

	export interface DeliveryBoy extends DeliveryBoyProfile {}

	export type Profile = Client | Admin | DeliveryBoy;
}
