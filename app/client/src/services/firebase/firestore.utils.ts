import {
	ArrayElement,
	Collections,
	CollectionType,
	Convertor,
	DocID,
	SubCollections,
} from "@shared/types";
import {
	addDoc,
	CollectionReference,
	deleteDoc,
	doc,
	DocumentData,
	DocumentReference,
	DocumentSnapshot,
	FieldValue,
	collection as firestoreCollection,
	onSnapshot as firestoreOnSnapshot,
	orderBy as firestoreOrderBy,
	query as firestoreQuery,
	where as firestoreWhere,
	getDoc,
	getDocs,
	OrderByDirection,
	Query,
	QueryConstraint,
	QuerySnapshot,
	setDoc,
	Unsubscribe,
	updateDoc,
	WhereFilterOp,
	WithFieldValue,
	writeBatch,
} from "firebase/firestore";
import { firestore } from "./config";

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

// export type UpdateData<T> = {
// 	[K in DotNestedKeys<T>]?: unknown;
// };

type WhereValue<T, Op extends WhereFilterOp> = Op extends "in" | "not-in"
	? T[]
	: Op extends "array-contains"
		? ArrayElement<T>
		: Op extends "array-contains-any"
			? ArrayElement<T>[]
			: T;

export class FirestoreWrapper<
	Type extends Collections | SubCollections,
	Key extends keyof CollectionType[Type],
> {
	private readonly collectionName: Collections | SubCollections;
	private collectionPath: string | undefined;
	private _constraint: QueryConstraint | undefined;

	get constraint(): QueryConstraint | undefined {
		return this._constraint;
	}

	set constraint(constraint: QueryConstraint | undefined) {
		this._constraint = constraint;
	}

	private pathGenerator(ids?: DocID[]) {
		if (this.collectionName.includes(":") && ids)
			return ids.reduce(
				(prev, curr) => prev.replace(":", "/" + curr + "/"),
				this.collectionName,
			);
		return ids ? undefined : this.collectionName;
	}

	set subID(ids: DocID[] | undefined) {
		this.collectionPath = this.pathGenerator(ids);
	}

	constructor(
		collection: Type extends Collections | SubCollections ? Type : never,
		config?: {
			subID?: Type extends SubCollections ? DocID[] : undefined;
			queryConstraint?: FirestoreWrapper<Type, Key>["constraint"];
		},
	) {
		this.collectionName = collection;
		this.subID = config?.subID;
		if (config?.queryConstraint) this.constraint = config?.queryConstraint;
	}

	doc(path: string) {
		return doc(this.collection(), path);
	}

	ref(id: DocID) {
		return this.doc(id);
	}

	collection() {
		if (!this.collectionPath)
			throw new Error(
				`Path not set for ${this.collectionName} and path ${this.collectionPath}.`,
			);
		return firestoreCollection(
			firestore,
			this.collectionPath,
		).withConverter(
			Convertor.clientConverter(this.collectionName),
		) as CollectionReference<CollectionType[Type]>;
	}

	addDoc(document: CollectionType[Type]) {
		return addDoc(this.collection(), { ...document });
	}

	addDocs(documents: CollectionType[Type][]) {
		return documents.map((document) => this.addDoc(document));
	}

	getDoc(id: DocID) {
		return getDoc(this.ref(id));
	}

	getDocs(query: Query<CollectionType[Type], DocumentData> = this.query()) {
		return getDocs(query);
	}

	setDoc(id: DocID, data: WithFieldValue<CollectionType[Type]>) {
		return setDoc(this.ref(id), { ...data });
	}

	updateDoc(id: DocID, data: UpdateData<CollectionType[Type]>) {
		return updateDoc(this.ref(id), { ...data });
	}

	deleteDoc(id: DocID) {
		return deleteDoc(this.ref(id));
	}

	async deleteDocs(ids: DocID[]) {
		if (ids.length === 0) return;

		for (let i = 0; i < ids.length; i += 500) {
			const batch = writeBatch(firestore);
			ids.slice(i, i + 500).forEach((id) => {
				batch.delete(this.ref(id));
			});
			await batch.commit();
		}
	}

	query(...queryConstraints: QueryConstraint[]) {
		const constraints = this.constraint
			? [this.constraint].concat(queryConstraints)
			: queryConstraints;
		return firestoreQuery(this.collection(), ...constraints);
	}

	where<Op extends WhereFilterOp>(
		fieldPath: Key | FieldValue,
		opStr: Op,
		value: WhereValue<CollectionType[Type][Key], Op>,
	) {
		return firestoreWhere(fieldPath as string, opStr, value);
	}

	orderBy(fieldPath: Key, directionStr?: OrderByDirection) {
		return firestoreOrderBy(fieldPath as string, directionStr);
	}

	onSnapshot<
		Ref extends
			| Query<CollectionType[Type], DocumentData>
			| DocumentReference<CollectionType[Type], DocumentData> = Query<
			CollectionType[Type],
			DocumentData
		>,
	>(
		cb: (
			snapshot: Ref extends Query<CollectionType[Type], DocumentData>
				? QuerySnapshot<CollectionType[Type], DocumentData>
				: DocumentSnapshot<CollectionType[Type], DocumentData>,
		) => void,
		ref?: Ref,
	): Unsubscribe {
		if (!ref || ref.type === "query")
			return firestoreOnSnapshot(
				this.query(),
				cb as (
					snapshot: QuerySnapshot<CollectionType[Type], DocumentData>,
				) => void,
			);

		return firestoreOnSnapshot(
			ref as DocumentReference<CollectionType[Type], DocumentData>,
			cb as (
				snapshot: DocumentSnapshot<CollectionType[Type], DocumentData>,
			) => void,
		);
	}
}
