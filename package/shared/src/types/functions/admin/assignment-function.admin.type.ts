import { Assignment, AssignmentSchema } from "../../collections/delivery";
import { Response } from "../index.function.type";

export interface CreateAssignmentPayload {
	assignment: AssignmentSchema.Types.Create;
}
export interface CreateAssignmentResponse extends Response {}

export interface RemoveAssignmentPayload {
	aid: Assignment["aid"];
}

export interface RemoveAssignmentResponse extends Response {}
