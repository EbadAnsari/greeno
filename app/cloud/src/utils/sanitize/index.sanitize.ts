import { sanitizeOrderUpdate } from "./orderUpdate.sanitize";
import { sanitizePlaceOrder } from "./placeOrder.sanitize";
import { sanitizeProduct } from "./product.sanitize";
import { sanitizeProfile } from "./profile.sanitize";
import { sanitizeAddress } from "./sanitizeAddress";
import { sanitizeUserBlock } from "./userBlock.sanitize";
import { sanitizeUserRole } from "./userRole.sanitize";

export namespace Sanitize {
	export const PlaceOrder = sanitizePlaceOrder;
	export const OrderUpdate = sanitizeOrderUpdate;
	export const Product = sanitizeProduct;
	export const UserBlock = sanitizeUserBlock;
	export const Profile = sanitizeProfile;

	export const UserRole = sanitizeUserRole;

	export const Address = sanitizeAddress;
}
