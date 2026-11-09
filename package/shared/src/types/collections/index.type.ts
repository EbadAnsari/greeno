import { DocID, FieldValue } from "@utils/firestore.utils";
import { AdminProfile } from "./admin/AdminProfile.type";
import { ClientProfile } from "./client/ClientProfile.type";
import {
	DeliveryBoyProfile,
	DeliveryBoyType,
} from "./delivery/DeliveryBoyProfile.type";

export { DeliveryBoyType };

export * from "./admin/Product.type";

export * from "./client/Address.type";
export * from "./client/Cart.type";
export * from "./client/Order.type";
export * from "./client/Wishlist.type";

export * from "./delivery/DeliveryAssignment.type";

export namespace Profile {
	export enum Role {
		DeliveryBoy = "delivery-boy",
		User = "user",
		Admin = "admin",
	}

	export interface ProfileDetails {
		fullName: string;
		mobileNumber: string;
		photoURL?: string;
		dateOfBirth?: string;

		email?: string;
		emailVerified: boolean;

		isBlocked?: boolean;
	}
	export interface BaseProfile {
		uid: DocID; // delivery boy id (matches auth uid)
		createdAt?: FieldValue;
	}

	export interface Client extends ClientProfile {}

	export interface Admin extends AdminProfile {}

	export interface DeliveryBoy extends DeliveryBoyProfile {}

	export type Profile = Client | Admin | DeliveryBoy;
}
