import {
	ArrayElement,
	CollectionIDs,
	Collections,
	CollectionType,
	Convertor,
	DocID,
	Product,
	SubCollections,
} from "@shared/types";
import {
	CollectionReference,
	DocumentData,
	DocumentReference,
	DocumentSnapshot,
	FieldValue,
	WhereFilterOp,
} from "firebase-admin/firestore";
import { db } from "./config";

type Primitive =
	| string
	| number
	| boolean
	| bigint
	| symbol
	| null
	| undefined
	| Date;

type DotNestedKeys<T> = {
	[K in keyof T & string]: T[K] extends Primitive
		? K
		: T[K] extends readonly unknown[]
			? K
			: T[K] extends object
				? K | `${K}.${DotNestedKeys<T[K]>}`
				: K;
}[keyof T & string];

type DotNestedValue<
	T,
	K extends string,
> = K extends `${infer Head}.${infer Tail}`
	? Head extends keyof T
		? DotNestedValue<NonNullable<T[Head]>, Tail>
		: never
	: K extends keyof T
		? T[K]
		: never;

export type UpdateData<T> = {
	[K in DotNestedKeys<T>]?: DotNestedValue<T, K>;
};

type WhereValue<Type, Operator extends WhereFilterOp> = Operator extends
	| "in"
	| "not-in"
	? Type[]
	: Operator extends "array-contains"
		? ArrayElement<Type>
		: Operator extends "array-contains-any"
			? ArrayElement<Type>[]
			: Type;

class CollectionFactory<
	Type extends Collections | SubCollections,
	Key extends keyof CollectionType[Type],
> {
	private readonly collectionName: Type;
	private readonly collectionRef: CollectionReference<
		CollectionType[Type],
		DocumentData
	>;

	constructor(collection: Type) {
		this.collectionName = collection;
		this.collectionRef = db
			.collection(collection)
			.withConverter(Convertor.serverConverter(collection));
	}

	subCollection(...ids: Array<DocID>) {
		return db
			.collection(
				ids.reduce(
					(prev, curr) => prev.replace(":", "/" + curr + "/"),
					this.collectionName,
				),
			)
			.withConverter(Convertor.serverConverter(this.collectionName));
	}

	async deleteCollection(
		collectionRef: CollectionReference<CollectionType[Type], DocumentData>,
		batchSize: number = 10,
	) {
		const snapshot = await collectionRef.limit(batchSize).get();
		if (snapshot.size === 0) return;

		const batch = db.batch();
		snapshot.docs.forEach((doc) => {
			batch.delete(doc.ref);
		});
		await batch.commit();

		process.nextTick(() => {
			this.deleteCollection(collectionRef, batchSize);
		});
	}

	doc(id?: DocID) {
		if (id) return this.collectionRef.doc(id);
		return this.collectionRef.doc();
	}

	get(id: DocID) {
		return this.doc(id).get();
	}

	async add(data: Omit<CollectionType[Type], (typeof CollectionIDs)[Type]>) {
		const docRef = this.doc();
		await docRef.set(data as CollectionType[Type]);
		return docRef;
	}

	set(id: DocID, data: CollectionType[Type]) {
		return this.doc(id).set(data);
	}

	update(id: DocID, data: UpdateData<CollectionType[Type]>) {
		return this.doc(id).update({ ...data });
	}

	where<Op extends WhereFilterOp>(
		fieldPath: Key | FieldValue,
		opStr: Op,
		value: WhereValue<CollectionType[Type], Op>,
	) {
		return this.collectionRef.where(fieldPath as string, opStr, value);
	}

	getAll<CType extends CollectionType[Type]>(
		...ref: DocumentReference<CType, DocumentData>[]
	) {
		return db.getAll(...ref) as Promise<
			DocumentSnapshot<CType, DocumentData>[]
		>;
	}
}

export const productCollection = new CollectionFactory<
	Collections.Product,
	keyof Product
>(Collections.Product);
export const orderCollection = new CollectionFactory(Collections.Order);
export const cartCollection = new CollectionFactory(SubCollections.Cart);
export const profileCollection = new CollectionFactory(Collections.Profile);
