import { FieldValue } from "../../../utils";
import { Product } from "../admin-side/Product.type";

export interface Wishlist {
	product: Product;
	addedAt: FieldValue;
}
