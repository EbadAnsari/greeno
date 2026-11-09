import { sanitizeOrder } from "./order.sanitize";
import { sanitizeOrderUpdate } from "./orderUpdate.sanitize";
import { sanitizeProduct } from "./product.sanitize";
import { sanitizeProfile } from "./profile.sanitize";
import { sanitizeUserBlock } from "./userBlock.sanitize";
import { sanitizeUserRole } from "./userRole.sanitize";

export namespace Sanitize {
	export const Order = sanitizeOrder;
	export const OrderUpdate = sanitizeOrderUpdate;
	export const Product = sanitizeProduct;
	export const UserBlock = sanitizeUserBlock;
	export const Profile = sanitizeProfile;

	export const UserRole = sanitizeUserRole;
}
