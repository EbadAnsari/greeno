import { AdminService } from "@services";
import { Assignment, AssignVehicleForDeliveryPayload } from "@shared/types";
import { create } from "zustand";

export interface AdminAssignmentStoreState {
	assignments: Assignment[];
	loading: boolean;
	error: string | null;
	assignmentOperationLoading: boolean;

	initAssignments(assignments: Assignment[]): void;
	addAssignment(
		assignmentPayload: AssignVehicleForDeliveryPayload,
	): Promise<void>;

	getAssignmentById(aid: Assignment["aid"]): Assignment | null;
}

export const useAdminAssignment = create<AdminAssignmentStoreState>(
	(set, get) => ({
		assignments: [],
		loading: true,
		assignmentOperationLoading: true,
		error: null,

		initAssignments(assignments) {
			set({
				assignments,
				loading: false,
				assignmentOperationLoading: false,
				error: null,
			});
		},

		async addAssignment(assignmentPayload) {
			set({
				assignmentOperationLoading: true,
				error: null,
			});
			await AdminService.Assignment.assignVehicle(assignmentPayload);
			set({
				assignmentOperationLoading: false,
			});
		},

		getAssignmentById(aid) {
			return (
				get().assignments.find(
					(assignment) => assignment.aid === aid,
				) ?? null
			);
		},
	}),
);
