import { functions } from "@services";
import {
	ChangeUserRolePayload,
	ChangeUserRoleResponse,
	CreateProductPayload,
	CreateProductResponse,
	DeleteProductPayload,
	DeleteProductResponse,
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
} from "@shared/types";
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

	export namespace Profile {
		export const chanegUserRole = (data: ChangeUserRolePayload) =>
			httpsCallable<
				ChangeUserRolePayload,
				Awaited<ChangeUserRoleResponse>
			>(
				functions,
				"chanegUserRole",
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
