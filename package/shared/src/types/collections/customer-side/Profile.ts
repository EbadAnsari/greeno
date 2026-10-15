import { DocID, FieldValue } from "../../../utils";
import { Product } from "../admin-side/Product";

export interface Cart {
	pid: DocID;
	product: Product;
	quantity: number;
	createdAt: FieldValue;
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

	cartItems: Cart[];
	wishlist: Wishlist[];
}
