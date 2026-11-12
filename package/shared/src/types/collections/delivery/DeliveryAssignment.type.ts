import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Order, OrderType } from "../client/Order.type";
import { Profile } from "../index.type";

export namespace AssignmentType {
	export enum Status {
		Assigned = "assigned",
		Unassigned = "unassigned",

		Accepted = "accepted",
		Rejected = "rejected",

		PickedUp = "picked-up",

		OutForDelivery = "out-for-delivery",
		Delivered = "delivered",

		Failed = "failed",
	}

	export interface ProofOfDelivery {
		otpVerified?: boolean;

		otp?: OrderType.DeliveryBoyDetails["otp"];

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

export interface DeliveryAssignment
	extends Pick<Order, "oid">, Pick<Profile.Profile, "uid"> {
	aid: DocID;

	status: AssignmentType.Status;
	failedReason?: string;

	proof?: AssignmentType.ProofOfDelivery;
}
