import {
	CollectionIDs,
	CollectionType,
	Collections,
	SubCollections,
} from "./types/collections/collection.utils.ts";
import { DocID, removeUndefined } from "./utils";
import { prepareForFirestore } from "./utils/prepareForFirestore.ts";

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

	function fromFirestoreDocument<T extends keyof CollectionType>(
		collection: T extends Collections | SubCollections ? T : never,
		snapshot: QueryDocumentSnapshot,
		options?: SnapshotOptions,
	): CollectionType[T] {
		return {
			...snapshot.data(options),
			[CollectionIDs[collection]]: snapshot.id,
		} as CollectionType[T];
	}

	export function clientConverter<T extends keyof CollectionType>(
		collection: T extends Collections | SubCollections ? T : never,
	): ClientFirestoreDataConverter<CollectionType[T]> {
		function toFirestore(schema: CollectionType[T]) {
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

	export function serverConverter<T extends keyof CollectionType>(
		collection: T extends Collections ? T : never,
	): ServerFirestoreDataConverter<CollectionType[T]> {
		function toFirestore(schema: CollectionType[T]) {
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
