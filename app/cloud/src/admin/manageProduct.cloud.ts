import {
	CreateProductPayload,
	CreateProductResponse,
	DeleteProductPayload,
	DeleteProductResponse,
	ToggleProductStatusPayload,
	ToggleProductStatusResponse,
	UpdateProductPayload,
	UpdateProductResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { productCollection } from "@utils/firestore.utils";
import { Sanitize } from "@utils/sanitize";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";

/**
 * Create a new product (Admin Only)
 */
export const createProduct = onCall<
	CreateProductPayload,
	CreateProductResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { product } = request.data || {};
	const sanitized = Sanitize.Product(product, false);

	const docRef = productCollection.doc();
	const newProduct = {
		...sanitized,
		pid: docRef.id,
	};

	await docRef.set(newProduct as any);

	return {
		success: true,
		pid: docRef.id,
	};
});

/**
 * Update an existing product (Admin Only)
 */
export const updateProduct = onCall<
	UpdateProductPayload,
	UpdateProductResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { pid, product } = request.data || {};
	if (!pid) {
		throw ServerError.invalidArgument("Product ID (pid) is required.");
	}

	const existingDoc = await productCollection.get(pid);
	if (!existingDoc.exists) {
		throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
	}

	const sanitized = Sanitize.Product(product, true);
	await productCollection.doc(pid).update(sanitized as any);

	return {
		success: true,
		pid,
	};
});

/**
 * Toggle product stock or deactivation status (Admin Only)
 */
export const toggleProductStatus = onCall<
	ToggleProductStatusPayload,
	ToggleProductStatusResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { pid, inStock, isDeactivated } = request.data || {};
	if (!pid) {
		throw ServerError.invalidArgument("Product ID (pid) is required.");
	}

	const existingDoc = await productCollection.get(pid);
	if (!existingDoc.exists) {
		throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
	}

	const existingData = existingDoc.data();
	const availability = {
		...(existingData?.availability || { inStock: true }),
	};

	if (typeof inStock === "boolean") {
		availability.inStock = inStock;
	}
	if (typeof isDeactivated === "boolean") {
		availability.isDeactivated = isDeactivated;
	}

	await productCollection.doc(pid).update({ availability } as any);

	return {
		success: true,
		pid,
	};
});

/**
 * Delete a product (Admin Only)
 */
export const deleteProduct = onCall<
	DeleteProductPayload,
	DeleteProductResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const { pid } = request.data || {};
	if (!pid) {
		throw ServerError.invalidArgument("Product ID (pid) is required.");
	}

	const existingDoc = await productCollection.get(pid);
	if (!existingDoc.exists) {
		throw ServerError.notFound(`Product with ID ${pid} does not exist.`);
	}

	await productCollection.doc(pid).delete();

	return {
		success: true,
		pid,
	};
});
