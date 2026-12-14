import { AdminService } from "@services";
import {
	CreateProductPayload,
	Product,
	UpdateProductPayload,
} from "@shared/types";
import { create } from "zustand";

export interface AdminProductStoreState {
	products: Product[];
	error: string | null;
	loading: boolean;

	initProduct(products: Product[]): void;

	createProduct(product: CreateProductPayload["product"]): Promise<string>;
	updateProduct(
		pid: string,
		product: UpdateProductPayload["product"],
	): Promise<void>;
	toggleStock(pid: string, inStock: boolean): Promise<void>;
	toggleDeactivated(pid: string, isDeactivated: boolean): Promise<void>;
	deleteProduct(pid: string): Promise<void>;
}

export const useAdminProduct = create<AdminProductStoreState>((set) => ({
	products: [],
	loading: true,
	error: null,
	actionLoading: false,

	initProduct(products) {
		set({ products, loading: true, error: null });
	},

	async createProduct(product) {
		set({ loading: true, error: null });
		try {
			const res = await AdminService.Product.create({
				product,
			});
			return res.pid;
		} catch (err: any) {
			const msg = err.message || "Failed to create product";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async updateProduct(pid, product) {
		set({ loading: true, error: null });
		try {
			await AdminService.Product.update({ pid, product });
		} catch (err: any) {
			const msg = err.message || "Failed to update product";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async toggleStock(pid, inStock) {
		set({ loading: true, error: null });
		try {
			await AdminService.Product.toggleStatus({
				pid,
				inStock,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to toggle stock status";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async toggleDeactivated(pid, isDeactivated) {
		set({ loading: true, error: null });
		try {
			await AdminService.Product.toggleStatus({
				pid,
				isDeactivated,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to toggle active status";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async deleteProduct(pid) {
		set({ loading: true, error: null });
		try {
			await AdminService.Product.remove({ pid });
		} catch (err: any) {
			const msg = err.message || "Failed to delete product";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},
}));
