import { DeepPartial, Vomit } from "../../../utility";
import { DocID } from "../../../utils/firestore.utils";
import { Product } from "../../collections/admin";
import { Response } from "../index.function.type";

export interface CreateProductPayload {
	product: Vomit<Product, "pid">;
}
export interface CreateProductResponse extends Response<{ pid: DocID }> {}

export interface UpdateProductPayload {
	pid: DocID;
	product: Partial<Product> | DeepPartial<Product>;
}
export interface UpdateProductResponse extends Response<{ pid: DocID }> {}

export interface ToggleProductStatusPayload {
	pid: DocID;
	inStock?: boolean;
	isDeactivated?: boolean;
}
export interface ToggleProductStatusResponse extends Response<{ pid: DocID }> {}

export interface DeleteProductPayload {
	pid: DocID;
}
export interface DeleteProductResponse extends Response<{ pid: DocID }> {}
