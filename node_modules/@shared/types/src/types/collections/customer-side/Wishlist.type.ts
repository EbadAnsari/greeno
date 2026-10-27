import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Product } from "../admin-side/Product.type";

export interface Wishlist {
	pid: DocID;
	product: Product;
	createdAt: FieldValue;
}
