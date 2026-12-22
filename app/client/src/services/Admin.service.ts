import { functions } from "@services";
import {
	AddOrderToAssignmentPayload,
	AddOrderToAssignmentResponse,
	AssignDeliveryBoyForAssignmentPayload,
	AssignDeliveryBoyForAssignmentResponse,
	ChangeUserRolePayload,
	ChangeUserRoleResponse,
	CreateAssignmentPayload,
	CreateAssignmentResponse,
	CreateProductPayload,
	CreateProductResponse,
	DeleteProductPayload,
	DeleteProductResponse,
	DocID,
	RemoveAssignmentPayload,
	RemoveAssignmentResponse,
	RemoveDeliveryBoyFromAssignmentPayload,
	RemoveDeliveryBoyFromAssignmentResponse,
	RemoveOrderFromAssignmentPayload,
	RemoveOrderFromAssignmentResponse,
	ToggleProductStatusPayload,
	ToggleProductStatusResponse,
	ToggleUserBlockPayload,
	ToggleUserBlockResponse,
	UpdateAdminProfilePayload,
	UpdateAdminProfileResponse,
	UpdateOrderDetailsPayload,
	UpdateOrderDetailsResponse,
	UpdateOrderStatusPayload,
	UpdateOrderStatusResponse,
	UpdateProductPayload,
	UpdateProductResponse,
	VehicleSchema,
} from "@shared/types";
import { vehicleCollection } from "@stores/admin";
import { httpsCallable } from "firebase/functions";

/**
 * Client service layer for admin cloud functions
 */
export namespace AdminService {
	export namespace Product {
		export const create = (data: CreateProductPayload) =>
			httpsCallable<CreateProductPayload, Awaited<CreateProductResponse>>(
				functions,
				"createProduct",
			)(data).then((res) => res.data);

		export const update = (data: UpdateProductPayload) =>
			httpsCallable<UpdateProductPayload, Awaited<UpdateProductResponse>>(
				functions,
				"updateProduct",
			)(data).then((res) => res.data);

		export const remove = (data: DeleteProductPayload) =>
			httpsCallable<DeleteProductPayload, Awaited<DeleteProductResponse>>(
				functions,
				"deleteProduct",
			)(data).then((res) => res.data);

		export const toggleStatus = (data: ToggleProductStatusPayload) =>
			httpsCallable<
				ToggleProductStatusPayload,
				Awaited<ToggleProductStatusResponse>
			>(
				functions,
				"toggleProductStatus",
			)(data).then((res) => res.data);
	}

	export namespace Order {
		export const updateStatus = (data: UpdateOrderStatusPayload) =>
			httpsCallable<
				UpdateOrderStatusPayload,
				Awaited<UpdateOrderStatusResponse>
			>(
				functions,
				"updateOrderStatus",
			)(data).then((res) => res.data);

		export const updateDetails = (data: UpdateOrderDetailsPayload) =>
			httpsCallable<
				UpdateOrderDetailsPayload,
				Awaited<UpdateOrderDetailsResponse>
			>(
				functions,
				"updateOrderDetails",
			)(data).then((res) => res.data);
	}

	export namespace User {
		export const toggleBlock = (data: ToggleUserBlockPayload) =>
			httpsCallable<
				ToggleUserBlockPayload,
				Awaited<ToggleUserBlockResponse>
			>(
				functions,
				"toggleUserBlock",
			)(data).then((res) => res.data);
	}

	export namespace Vehicle {
		export function create(vehicle: VehicleSchema.Types.Create) {
			return vehicleCollection.addDoc(vehicle);
		}
		export function update(
			vid: DocID,
			vehicle: VehicleSchema.Types.Update,
		) {
			return vehicleCollection.updateDoc(vid, vehicle);
		}
	}

	export namespace Assignment {
		export const createAssignment = (data: CreateAssignmentPayload) =>
			httpsCallable<
				CreateAssignmentPayload,
				Awaited<CreateAssignmentResponse>
			>(
				functions,
				"createAssignment",
			)(data).then((res) => res.data);

		export const removeAssignment = (data: RemoveAssignmentPayload) =>
			httpsCallable<
				RemoveAssignmentPayload,
				Awaited<RemoveAssignmentResponse>
			>(
				functions,
				"removeAssignment",
			)(data).then((res) => res.data);

		export const addOrderToAssignment = (data: AddOrderToAssignmentPayload) =>
			httpsCallable<
				AddOrderToAssignmentPayload,
				Awaited<AddOrderToAssignmentResponse>
			>(
				functions,
				"addOrderForAssignment",
			)(data).then((res) => res.data);

		export const removeOrderFromAssignment = (
			data: RemoveOrderFromAssignmentPayload,
		) =>
			httpsCallable<
				RemoveOrderFromAssignmentPayload,
				Awaited<RemoveOrderFromAssignmentResponse>
			>(
				functions,
				"removeOrderFromAssignment",
			)(data).then((res) => res.data);

		export const assignDeliveryBoyForAssignment = (
			data: AssignDeliveryBoyForAssignmentPayload,
		) =>
			httpsCallable<
				AssignDeliveryBoyForAssignmentPayload,
				Awaited<AssignDeliveryBoyForAssignmentResponse>
			>(
				functions,
				"assignDeliveryBoyForAssignment",
			)(data).then((res) => res.data);

		export const removeDeliveryBoyFromAssignment = (
			data: RemoveDeliveryBoyFromAssignmentPayload,
		) =>
			httpsCallable<
				RemoveDeliveryBoyFromAssignmentPayload,
				Awaited<RemoveDeliveryBoyFromAssignmentResponse>
			>(
				functions,
				"removeDeliveryBoyFromAssignment",
			)(data).then((res) => res.data);
	}

	export namespace Profile {
		export const chanegUserRole = (data: ChangeUserRolePayload) =>
			httpsCallable<
				ChangeUserRolePayload,
				Awaited<ChangeUserRoleResponse>
			>(
				functions,
				"changeUserRole",
			)(data).then((res) => res.data);
	}
	// Profile Operations
	export const updateAdminProfile = (data: UpdateAdminProfilePayload) =>
		httpsCallable<
			UpdateAdminProfilePayload,
			Awaited<UpdateAdminProfileResponse>
		>(
			functions,
			"updateAdminProfile",
		)(data).then((res) => res.data);
}
