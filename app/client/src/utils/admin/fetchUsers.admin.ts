import { FirestoreWrapper } from "@services";
import {
	CollectionIDs,
	Collections,
	CollectionType,
	FieldPath,
	Profile,
} from "@shared/types";
import {
	adminProfileCollection,
	clientProfileCollection,
	deliveryBoyProfileCollection,
} from "@stores";

type ProfileCollections =
	| Collections.AdminProfile
	| Collections.DeliveryBoyProfile
	| Collections.UserProfile;

function getProfileQuery<
	Type extends ProfileCollections,
	Collection extends CollectionType[Type],
	Key extends Exclude<FieldPath<Collection>, (typeof CollectionIDs)[Type]>,
>(
	collection: FirestoreWrapper<Type, Collection, Key>,
	field: Key,
	search: string | null,
	limit: number,
) {
	const trimmedSearch = search?.trim();
	if (trimmedSearch) {
		return collection.query(
			collection.orderBy(field),
			collection.startAt(trimmedSearch),
			collection.endAt(trimmedSearch + "\uf8ff"),
			collection.limit(limit),
		);
	}

	return collection.query(
		collection.orderBy("createdAt" as Key, "desc"),
		collection.limit(limit),
	);
}

export async function fetchUsers(
	userType: Profile.Role,
	searchFilter: string,
	limit: number,
) {
	const searchQuery = searchFilter.trim();
	const collection = {
		[Profile.Role.Admin]: adminProfileCollection,
		[Profile.Role.DeliveryBoy]: deliveryBoyProfileCollection,
		[Profile.Role.User]: clientProfileCollection,
	}[userType] as FirestoreWrapper<
		ProfileCollections,
		Profile.Profile,
		Exclude<FieldPath<Profile.Profile>, "uid">
	>;

	if (searchQuery === "")
		return (
			await collection.getDocs(
				collection.query(
					collection.orderBy("createdAt", "desc"),
					collection.limit(limit),
				),
			)
		).docs.map((doc) => doc.data());

	const snapshots = await Promise.all(
		(
			["details.fullName", "details.mobileNumber"] as Exclude<
				FieldPath<Profile.Profile>,
				"uid"
			>[]
		).map((field) =>
			collection.getDocs(
				getProfileQuery(collection, field, searchFilter, limit),
			),
		),
	);

	return snapshots
		.map((snapshot) => snapshot.docs.map((doc) => doc.data()))
		.flat();
}
