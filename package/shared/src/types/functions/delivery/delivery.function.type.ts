import { DocID } from "../../../utils/firestore.utils";
import { AssignmentType } from "../../collections/delivery/DeliveryAssignment.type";
import {
	DeliveryBoyProfile,
	DeliveryBoyType,
} from "../../collections/delivery/DeliveryBoyProfile.type";
import { Response } from "../index.function.type";

export interface RegisterDeliveryBoyPayload {
	deliveryBoy: Omit<DeliveryBoyProfile, "did" | "createdAt" | "updatedAt">;
}
export type RegisterDeliveryBoyResponse = Response<{ did: DocID }>;

export interface UpdateDeliveryBoyStatusPayload {
	did: DocID;
	status: DeliveryBoyType.Status;
	currentLocation?: DeliveryBoyType.Location;
}
export type UpdateDeliveryBoyStatusResponse = Response<{ did: DocID }>;

export interface AssignDeliveryOrderPayload {
	oid: DocID;
	did: DocID;
	deliveryBoyName: string;
	deliveryBoyPhone: string;
}
export type AssignDeliveryOrderResponse = Response<{ assignmentId: DocID }>;

export interface UpdateAssignmentStatusPayload {
	assignmentId: DocID;
	status: AssignmentType.Status;
	proof?: AssignmentType.ProofOfDelivery;
	failedReason?: string;
}
export type UpdateAssignmentStatusResponse = Response<{ assignmentId: DocID }>;
