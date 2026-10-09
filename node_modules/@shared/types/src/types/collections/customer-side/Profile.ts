import { DocID, FieldValue } from "../../../utils";
import { Product } from "../admin-side/Product";

export interface CartItem {
	product: Product;
	type: "product";
	quantity: number;
	addedAt: FieldValue;
}

export interface Wishlist {
	product: Product;
	addedAt: FieldValue;
}

export interface Profile {
	uid: DocID;
	fullName: string;
	mobileNumber: string;
	email?: string;
	photoURL?: string;
	dateOfBirth?: string;
	primaryHealthGoal?: string;
	currentArea?: string;
	createdAt?: FieldValue;

	emailVarified: boolean;

	cartItems: CartItem[];
	wishlist: Wishlist[];
}
