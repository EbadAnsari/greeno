import {
	ArrayElement,
	Collections,
	CollectionType,
	Convertor,
	DocID,
} from "@shared/types";
import {
	addDoc,
	CollectionReference,
	deleteDoc,
	doc,
	DocumentData,
	FieldValue,
	collection as firestoreCollection,
	onSnapshot as firestoreOnSnapshot,
	query as firestoreQuery,
	where as firestoreWhere,
	getDoc,
	getDocs,
	orderBy,
	OrderByDirection,
	Query,
	QueryConstraint,
	QuerySnapshot,
	setDoc,
	UpdateData,
	updateDoc,
	WhereFilterOp,
	WithFieldValue,
} from "firebase/firestore";
import { firestore } from "./config";

type WhereValue<T, Op extends WhereFilterOp> = Op extends "in" | "not-in"
	? T[]
	: Op extends "array-contains"
		? ArrayElement<T>
		: Op extends "array-contains-any"
			? ArrayElement<T>[]
			: T;

export class FirestoreWrapper<
	Type extends Collections,
	Key extends keyof CollectionType[Type],
> {
	private readonly collectionName: Collections;

	constructor(collection: Type extends Collections ? Type : never) {
		this.collectionName = collection;
	}

	doc(path: string, ...pathSegment: Key[]) {
		return doc(this.collection(), path, ...(pathSegment as string[]));
	}

	ref(id: DocID) {
		return this.doc(id);
	}

	collection() {
		return firestoreCollection(
			firestore,
			this.collectionName,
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

	query(...queryConstraints: QueryConstraint[]) {
		return firestoreQuery(this.collection(), ...queryConstraints);
	}

	where<Op extends WhereFilterOp>(
		fieldPath: Key | FieldValue,
		opStr: Op,
		value: WhereValue<CollectionType[Type][Key], Op>,
	) {
		return firestoreWhere(fieldPath as string, opStr, value);
	}

	orderBy(fieldPath: Key, directionStr?: OrderByDirection) {
		return orderBy(fieldPath as string, directionStr);
	}

	onSnapshot(
		cb: (
			snapshot: QuerySnapshot<CollectionType[Type], DocumentData>,
		) => void,
		query: Query<CollectionType[Type], DocumentData> = this.query(),
	) {
		return firestoreOnSnapshot(query, cb);
	}
}
