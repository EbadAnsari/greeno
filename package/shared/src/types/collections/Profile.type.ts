import { DocID, FieldValue } from "../../utils/firestore.utils";
import { AdminProfile } from "./admin/AdminProfile.type";
import { ClientProfile } from "./client/ClientProfile.type";
import { DeliveryBoyProfile } from "./delivery/DeliveryBoyProfile.type";

export namespace Profile {
	export enum Role {
		DeliveryBoy = "delivery-boy",
		User = "user",
		Admin = "admin",
	}

	export interface ProfileDetails {
		fullName: string;
		mobileNumber: string;

		email: string;
		emailVerified: boolean;

		isBlocked: boolean;
	}
	export interface BaseProfile {
		uid: DocID; // delivery boy id (matches auth uid)
		createdAt: FieldValue;
	}

	export interface Client extends ClientProfile {}

	export interface Admin extends AdminProfile {}

	export interface DeliveryBoy extends DeliveryBoyProfile {}

	export type Profile = Client | Admin | DeliveryBoy;
}
