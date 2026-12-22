import { Order } from "../../collections/client";
import {
	Assignment,
	AssignmentSchema,
	DeliveryBoyProfile,
} from "../../collections/delivery";
import { Response } from "../index.function.type";

export interface CreateAssignmentPayload {
	assignment: AssignmentSchema.Types.Create;
}
export interface CreateAssignmentResponse extends Response {}

export interface RemoveAssignmentPayload {
	aid: Assignment["aid"];
}

export interface RemoveAssignmentResponse extends Response {}

export interface AddOrderToAssignmentPayload {
	aid: Assignment["aid"];
	oids: Order["oid"][];
}

export interface AddOrderToAssignmentResponse extends Response {}

export interface RemoveOrderFromAssignmentPayload {
	aid: Assignment["aid"];
	oids: Order["oid"][];
}

export interface RemoveOrderFromAssignmentResponse extends Response {}

export interface AssignDeliveryBoyForAssignmentPayload {
	aid: Assignment["aid"];
	uid: DeliveryBoyProfile["uid"];
}

export interface AssignDeliveryBoyForAssignmentResponse extends Response {}

export interface RemoveDeliveryBoyFromAssignmentPayload {
	aid: Assignment["aid"];
}

export interface RemoveDeliveryBoyFromAssignmentResponse extends Response {}
