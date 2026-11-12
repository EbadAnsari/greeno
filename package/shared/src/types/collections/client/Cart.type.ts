import { DocID, FieldValue } from "../../../utils/firestore.utils";
import { Product } from "../index.type";

export interface Cart {
	pid: DocID;
	product: Product;
	quantity: number;
	createdAt: FieldValue;
}
