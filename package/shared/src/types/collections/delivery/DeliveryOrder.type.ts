import { DocID, FieldValue } from "@utils/firestore.utils";
import { Order } from "../client/Order.type";

export namespace DeliveryOrderType {
	export enum AssignmentStatus {
		UNASSIGNED = "UNASSIGNED",
		ASSIGNED = "ASSIGNED",
		ACCEPTED = "ACCEPTED",
		REJECTED = "REJECTED",
		PICKED_UP = "PICKED_UP",
		OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
		DELIVERED = "DELIVERED",
		FAILED = "FAILED",
	}

	export interface ProofOfDelivery {
		otpVerified?: boolean;
		otp?: string;
		recipientName?: string;
		signatureUrl?: string;
		deliveryNotes?: string;
		deliveredAt?: FieldValue | string;
	}
}

export interface DeliveryAssignment {
	assignmentId: DocID;
	oid: Order["oid"];
	did: DocID; // DeliveryBoy did
	deliveryBoyName: string;
	deliveryBoyPhone: string;
	status: DeliveryOrderType.AssignmentStatus;
	assignedAt: FieldValue;
	acceptedAt?: FieldValue;
	pickedUpAt?: FieldValue;
	deliveredAt?: FieldValue;
	failedReason?: string;
	proof?: DeliveryOrderType.ProofOfDelivery;
}
