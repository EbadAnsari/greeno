import { functions } from "@services";
import {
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
	export const createProduct = (data: CreateProductPayload) =>
		httpsCallable<CreateProductPayload, Awaited<CreateProductResponse>>(
			functions,
			"createProduct",
		)(data).then((res) => res.data);

	export const updateProduct = (data: UpdateProductPayload) =>
		httpsCallable<UpdateProductPayload, Awaited<UpdateProductResponse>>(
			functions,
			"updateProduct",
		)(data).then((res) => res.data);

	export const toggleProductStatus = (data: ToggleProductStatusPayload) =>
		httpsCallable<
			ToggleProductStatusPayload,
			Awaited<ToggleProductStatusResponse>
		>(
			functions,
			"toggleProductStatus",
		)(data).then((res) => res.data);

	export const deleteProduct = (data: DeleteProductPayload) =>
		httpsCallable<DeleteProductPayload, Awaited<DeleteProductResponse>>(
			functions,
			"deleteProduct",
		)(data).then((res) => res.data);

	// Order Operations
	export const updateOrderStatus = (data: UpdateOrderStatusPayload) =>
		httpsCallable<
			UpdateOrderStatusPayload,
			Awaited<UpdateOrderStatusResponse>
		>(
			functions,
			"updateOrderStatus",
		)(data).then((res) => res.data);

	export const updateOrderDetails = (data: UpdateOrderDetailsPayload) =>
		httpsCallable<
			UpdateOrderDetailsPayload,
			Awaited<UpdateOrderDetailsResponse>
		>(
			functions,
			"updateOrderDetails",
		)(data).then((res) => res.data);

	// User Operations
	export const toggleUserBlock = (data: ToggleUserBlockPayload) =>
		httpsCallable<ToggleUserBlockPayload, Awaited<ToggleUserBlockResponse>>(
			functions,
			"toggleUserBlock",
		)(data).then((res) => res.data);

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
