import { AdminLayout } from "./admin/Admin.layout";
import { ClientLayout } from "./client/Client.layout";
import { DeliveryLayout } from "./delivery/Delivery.layout";
import { PublicLayout } from "./Public.layout";

export namespace Layout {
	export const Client = ClientLayout;
	export const Admin = AdminLayout;
	export const Delivery = DeliveryLayout;
	export const Public = PublicLayout;
}
