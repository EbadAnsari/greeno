import { AdminDashboardSkeleton } from "./admin/Dashboard.skeleton";
import { AdminOrderDetailSkeleton } from "./admin/OrderDetail.skeleton";
import { AdminOrdersSkeleton } from "./admin/Orders.skeleton";
import { AdminProductsSkeleton } from "./admin/Products.skeleton";
import { AdminProfileSkeleton } from "./admin/Profile.skeleton";
import { AdminUsersSkeleton } from "./admin/Users.skeleton";
import { CartSkeleton } from "./client/Cart.skeleton";
import { ProductListingSkeleton } from "./client/ProductListing.skeleton";
import { ProfileSkeleton } from "./client/Profile.skeleton";

export namespace Skeleton {
	export namespace Client {
		export const Profile = ProfileSkeleton;
		export const ProductListing = ProductListingSkeleton;
		export const Cart = CartSkeleton;
	}

	export namespace Admin {
		export const Dashboard = AdminDashboardSkeleton;
		export const Products = AdminProductsSkeleton;
		export const Orders = AdminOrdersSkeleton;
		export const OrderDetail = AdminOrderDetailSkeleton;
		export const Users = AdminUsersSkeleton;
		export const Profile = AdminProfileSkeleton;
	}
}
