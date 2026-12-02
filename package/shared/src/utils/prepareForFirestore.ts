import { CollectionType } from "../types/collections/collection.utils";
import { Collections, SubCollections } from "../types/collections/index.type";

export const prepareForFirestore: {
	[K in keyof CollectionType]: (
		schema: CollectionType[K],
	) => CollectionType[K];
} = {
	[Collections.AdminProfile]: (data) => data,
	[Collections.ClientProfile]: (data) => data,

	[Collections.DeliveryBoyProfile]: (data) => data,
	[Collections.Assignment]: (data) => data,
	[Collections.Vehicle]: (data) => data,

	[Collections.Product]: (data) => data,
	[Collections.Order]: (data) => data,

	[SubCollections.Address]: (data) => data,
	[SubCollections.Cart]: (data) => data,
	[SubCollections.Wishlist]: (data) => data,
};
