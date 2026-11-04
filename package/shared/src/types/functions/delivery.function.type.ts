import { DocID } from "../../utils/firestore.utils";
import {
	DeliveryBoy,
	DeliveryBoyType,
} from "../collections/delivery/DeliveryBoyProfile.type";
import { DeliveryOrderType } from "../collections/delivery/DeliveryOrder.type";
import { Response } from "./client.function.type";

export interface RegisterDeliveryBoyPayload {
	deliveryBoy: Omit<DeliveryBoy, "did" | "createdAt" | "updatedAt">;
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
	status: DeliveryOrderType.AssignmentStatus;
	proof?: DeliveryOrderType.ProofOfDelivery;
	failedReason?: string;
}
export type UpdateAssignmentStatusResponse = Response<{ assignmentId: DocID }>;
