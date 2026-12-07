import { AssignmentSchema } from "../../collections/delivery";
import { Response } from "../index.function.type";

export interface AssignVehicleForDeliveryPayload {
	assignmentPayload: AssignmentSchema.Types.Create;
}
export interface AssignVehicleForDeliveryResponse extends Response {}
