import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Order, OrderType } from "../client/Order.type";
import { DeliveryBoyProfile, Profile } from "../index.type";
import { Vehicle } from "./Vehicle.type";

export namespace AssignmentType {
	export enum Status {
		Assigned = "assigned",
		// Unassigned = "unassigned",

		// Accepted = "accepted",
		// Rejected = "rejected",

		PickedUp = "picked-up",

		OutForDelivery = "out-for-delivery",
		Delivered = "delivered",

		Failed = "failed",
	}

	export interface ProofOfDelivery extends Pick<
		OrderType.DeliveryBoyDetails,
		"otp"
	> {
		otpVerified?: boolean;

		recipientName?: Profile.Profile["details"]["fullName"];
		deliveryNotes?: OrderType.DeliveryBoyDetails["notes"];

		deliveredAt?: FieldValue;
	}

	export interface TimingInfo {
		assignedAt: FieldValue;
		acceptedAt?: FieldValue;
		pickedUpAt?: FieldValue;
		deliveredAt?: FieldValue;
	}
}

export interface Assignment extends Pick<Order, "oid"> {
	aid: DocID;

	status: AssignmentType.Status;

	deliveryVehicle: Vehicle;
	deliveryBoy: Pick<DeliveryBoyProfile, "uid" | "details">;

	failedReason?: string;
	proof: AssignmentType.ProofOfDelivery | null;
}
