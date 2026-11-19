import {
	CollectionIDs,
	Collections,
	CollectionType,
	SubCollections,
} from "./types/collections/collection.utils";
import { DocID } from "./utils/firestore.utils";
import { prepareForFirestore } from "./utils/prepareForFirestore";
import { removeUndefined } from "./utils/removeUndefined";

export namespace Convertor {
	interface DocumentData {
		[field: string]: any;
	}

	interface SnapshotOptions {}

	interface QueryDocumentSnapshot {
		data(options?: SnapshotOptions): DocumentData;
		id: DocID;
	}

	interface ServerFirestoreDataConverter<T> {
		toFirestore(schema: T): DocumentData;
		fromFirestore(snapshot: QueryDocumentSnapshot): T;
	}

	interface ClientFirestoreDataConverter<T> {
		toFirestore(schema: T): DocumentData;
		fromFirestore(
			snapshot: QueryDocumentSnapshot,
			options?: SnapshotOptions,
		): T;
	}

	function toFirestoreDocument<T extends keyof CollectionType>(
		collection: T,
		schema: CollectionType[T],
	): DocumentData {
		const { [CollectionIDs[collection]]: _, ...data } =
			prepareForFirestore[collection](schema);
		return removeUndefined(data) as DocumentData;
	}

	function fromFirestoreDocument<Type extends Collections | SubCollections>(
		collection: Type,
		snapshot: QueryDocumentSnapshot,
		options?: SnapshotOptions,
	): CollectionType[Type] {
		return {
			...snapshot.data(options),
			[CollectionIDs[collection]]: snapshot.id,
		} as CollectionType[Type];
	}

	export function clientConverter<Type extends Collections | SubCollections>(
		collection: Type,
	): ClientFirestoreDataConverter<CollectionType[Type]> {
		function toFirestore(schema: CollectionType[Type]) {
			return toFirestoreDocument(collection, schema);
		}

		function fromFirestore(
			snapshot: QueryDocumentSnapshot,
			options?: SnapshotOptions,
		) {
			return fromFirestoreDocument(collection, snapshot, options);
		}

		return {
			toFirestore,
			fromFirestore,
		};
	}

	export function serverConverter<Type extends Collections | SubCollections>(
		collection: Type,
	): ServerFirestoreDataConverter<CollectionType[Type]> {
		function toFirestore(schema: CollectionType[Type]) {
			return toFirestoreDocument(collection, schema);
		}

		function fromFirestore(snapshot: QueryDocumentSnapshot) {
			return fromFirestoreDocument(collection, snapshot);
		}

		return {
			toFirestore,
			fromFirestore,
		};
	}
}
