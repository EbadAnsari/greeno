import { sanitizeAddress } from "./address.sanitize";
import { sanitizeAssign } from "./admin/sanitizeAssign";
import { sanitizeOrderUpdate } from "./orderUpdate.sanitize";
import { sanitizePlaceOrder } from "./placeOrder.sanitize";
import { sanitizeProduct } from "./product.sanitize";
import {
	sanitizeAdminProfile,
	sanitizeClientProfile,
	sanitizeDeliveryBoyProfile,
} from "./profile";
import { sanitizeUserBlock } from "./userBlock.sanitize";
import { sanitizeUserRole } from "./userRole.sanitize";

export namespace Sanitize {
	export const PlaceOrder = sanitizePlaceOrder;
	export const OrderUpdate = sanitizeOrderUpdate;
	export const Product = sanitizeProduct;
	export const UserBlock = sanitizeUserBlock;

	export const AdminProfile = sanitizeAdminProfile;
	export const UserProfile = sanitizeClientProfile;
	export const DeliveryBoyProfile = sanitizeDeliveryBoyProfile;

	export const UserRole = sanitizeUserRole;

	export const Address = sanitizeAddress;

	export const Assign = sanitizeAssign;
}
