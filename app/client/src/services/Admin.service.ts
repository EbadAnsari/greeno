import { functions } from "@services";
import {
	AssignVehicleForDeliveryPayload,
	AssignVehicleForDeliveryResponse,
	ChangeUserRolePayload,
	ChangeUserRoleResponse,
	CreateProductPayload,
	CreateProductResponse,
	DeleteProductPayload,
	DeleteProductResponse,
	DocID,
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
		export const assignVehicle = (data: AssignVehicleForDeliveryPayload) =>
			httpsCallable<
				AssignVehicleForDeliveryPayload,
				Awaited<AssignVehicleForDeliveryResponse>
			>(
				functions,
				"assignVehicleForDelivery",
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
