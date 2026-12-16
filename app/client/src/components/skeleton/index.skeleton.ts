import { useEffect } from "react";
import { AdminDashboardSkeleton } from "./admin/Dashboard.skeleton";
import { AdminOrderDetailSkeleton } from "./admin/OrderDetail.skeleton";
import { AdminOrdersSkeleton } from "./admin/Orders.skeleton";
import { AdminProductsSkeleton } from "./admin/Products.skeleton";
import { AdminProfileSkeleton } from "./admin/Profile.skeleton";
import { AdminUsersSkeleton } from "./admin/Users.skeleton";
import { CartSkeleton } from "./client/Cart.skeleton";
import { CheckoutSkeleton } from "./client/Checkout.skeleton";
import { HomeSkeleton } from "./client/Home.skeleton";
import { ProductDescriptionSkeleton } from "./client/ProductDescription.skeleton";
import { ProductDescriptionLayoutSkeleton } from "./client/ProductDescriptionLayout.skeleton";
import { ProductListingSkeleton } from "./client/ProductListing.skeleton";
import {
	ProfileAddressesSkeleton,
	ProfileEditSkeleton,
	ProfileNotificationsSkeleton,
	ProfileOffersSkeleton,
	ProfileOrdersSkeleton,
	ProfileWishlistSkeleton,
} from "./client/profile";
import { ProfileSkeleton } from "./client/Profile.skeleton";

export function scrollToTop() {
	useEffect(() => {
		window.scrollTo({ top: 0 });
	}, []);
}

export namespace Skeleton {
	export namespace Client {
		export const Home = HomeSkeleton;
		export const ProductListing = ProductListingSkeleton;
		export const ProductDescription = ProductDescriptionSkeleton;
		export const ProductDescriptionLayout =
			ProductDescriptionLayoutSkeleton;
		export const Cart = CartSkeleton;
		export const Checkout = CheckoutSkeleton;

		export namespace Profile {
			export const Index = ProfileSkeleton;
			export const Edit = ProfileEditSkeleton;
			export const Orders = ProfileOrdersSkeleton;
			export const Addresses = ProfileAddressesSkeleton;
			export const Wishlist = ProfileWishlistSkeleton;
			export const Offers = ProfileOffersSkeleton;
			export const Notifications = ProfileNotificationsSkeleton;
		}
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
