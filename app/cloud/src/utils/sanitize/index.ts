import { sanitizeOrder } from "./sanitizeOrder";
import { sanitizeOrderUpdate } from "./sanitizeOrderUpdate";
import { sanitizeProduct } from "./sanitizeProduct";
import { sanitizeProfile } from "./sanitizeProfile";
import { sanitizeUserBlock } from "./sanitizeUserBlock";

export namespace Sanitize {
	export const Order = sanitizeOrder;
	export const OrderUpdate = sanitizeOrderUpdate;
	export const Product = sanitizeProduct;
	export const UserBlock = sanitizeUserBlock;
	export const Profile = sanitizeProfile;
}
