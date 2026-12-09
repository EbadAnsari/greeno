import { AdminService } from "@services";
import { Assignment, CreateAssignmentPayload } from "@shared/types";
import { create } from "zustand";

export interface AdminAssignmentStoreState {
	assignments: Assignment[];
	loading: boolean;
	error: string | null;
	assignmentOperationLoading: boolean;

	initAssignments(assignments: Assignment[]): void;
	createAssignment(assignmentPayload: CreateAssignmentPayload): Promise<void>;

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

		async createAssignment(assignmentPayload) {
			set({
				assignmentOperationLoading: true,
				error: null,
			});
			await AdminService.Assignment.createAssignment(assignmentPayload);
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
