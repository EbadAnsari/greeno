import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Product } from "../admin-side/Product.type";

export interface Cart {
	pid: DocID;
	product: Product;
	quantity: number;
	createdAt: FieldValue;
}
