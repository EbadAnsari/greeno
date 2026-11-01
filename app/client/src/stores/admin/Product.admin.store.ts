import { AdminService } from "@services";
import { CreateProductPayload, Product } from "@shared/types";
import { create } from "zustand";

export interface AdminProductStoreState {
	products: Product[];
	loading: boolean;
	error: string | null;
	actionLoading: boolean;

	initProduct(products: Product[]): void;

	createProduct(product: CreateProductPayload["product"]): Promise<string>;
	updateProduct(pid: string, product: Partial<Product>): Promise<void>;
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
		set({ actionLoading: true, error: null });
		try {
			const res = await AdminService.createProduct({
				product,
			});
			return res.pid;
		} catch (err: any) {
			const msg = err.message || "Failed to create product";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	async updateProduct(pid, product) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.updateProduct({ pid, product });
		} catch (err: any) {
			const msg = err.message || "Failed to update product";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	async toggleStock(pid, inStock) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.toggleProductStatus({
				pid,
				inStock,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to toggle stock status";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	async toggleDeactivated(pid, isDeactivated) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.toggleProductStatus({
				pid,
				isDeactivated,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to toggle active status";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	async deleteProduct(pid) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.deleteProduct({ pid });
		} catch (err: any) {
			const msg = err.message || "Failed to delete product";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},
}));
