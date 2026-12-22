import { AdminService } from "@services";
import {
	AddOrderToAssignmentPayload,
	AssignDeliveryBoyForAssignmentPayload,
	Assignment,
	CreateAssignmentPayload,
	RemoveDeliveryBoyFromAssignmentPayload,
	RemoveOrderFromAssignmentPayload,
} from "@shared/types";
import { create } from "zustand";

export interface AdminAssignmentStoreState {
	assignments: Assignment[];
	loading: boolean;
	assignmentOperationLoading: boolean;

	initAssignments(assignments: Assignment[]): void;
	createAssignment(assignmentPayload: CreateAssignmentPayload): Promise<void>;
	addOrderToAssignment(payload: AddOrderToAssignmentPayload): Promise<void>;
	removeOrderFromAssignment(
		payload: RemoveOrderFromAssignmentPayload,
	): Promise<void>;
	assignDeliveryBoy(
		payload: AssignDeliveryBoyForAssignmentPayload,
	): Promise<void>;
	removeDeliveryBoy(
		payload: RemoveDeliveryBoyFromAssignmentPayload,
	): Promise<void>;

	getAssignmentById(aid: Assignment["aid"]): Assignment | null;
}

export const useAdminAssignment = create<AdminAssignmentStoreState>(
	(set, get) => ({
		assignments: [],
		loading: true,
		assignmentOperationLoading: true,

		initAssignments(assignments) {
			set({
				assignments,
				loading: false,
				assignmentOperationLoading: false,
			});
		},

		async createAssignment(assignmentPayload) {
			set({
				assignmentOperationLoading: true,
			});
			await AdminService.Assignment.createAssignment(assignmentPayload);
			set({
				assignmentOperationLoading: false,
			});
		},

		async addOrderToAssignment(payload) {
			set({
				assignmentOperationLoading: true,
			});
			try {
				await AdminService.Assignment.addOrderToAssignment(payload);
			} finally {
				set({
					assignmentOperationLoading: false,
				});
			}
		},

		async removeOrderFromAssignment(payload) {
			set({
				assignmentOperationLoading: true,
			});
			try {
				await AdminService.Assignment.removeOrderFromAssignment(
					payload,
				);
			} finally {
				set({
					assignmentOperationLoading: false,
				});
			}
		},

		async assignDeliveryBoy(payload) {
			set({
				assignmentOperationLoading: true,
			});
			try {
				await AdminService.Assignment.assignDeliveryBoyForAssignment(
					payload,
				);
			} finally {
				set({
					assignmentOperationLoading: false,
				});
			}
		},

		async removeDeliveryBoy(payload) {
			set({
				assignmentOperationLoading: true,
			});
			try {
				await AdminService.Assignment.removeDeliveryBoyFromAssignment(
					payload,
				);
			} finally {
				set({
					assignmentOperationLoading: false,
				});
			}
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
