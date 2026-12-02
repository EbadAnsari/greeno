import {
	CollectionIDs,
	Collections,
	CollectionType,
	Convertor,
	DeepPartial,
	DocID,
	FieldPath,
	objectToDottedKeys,
	Operator,
	SubCollections,
	UpdateData,
	WhereValue,
} from "@shared/types";
import {
	addDoc,
	CollectionReference,
	deleteDoc,
	doc,
	DocumentReference,
	DocumentSnapshot,
	FieldValue,
	collection as firestoreCollection,
	endAt as firestoreEndAt,
	limit as firestoreLimit,
	onSnapshot as firestoreOnSnapshot,
	orderBy as firestoreOrderBy,
	query as firestoreQuery,
	startAt as firestoreStartAt,
	UpdateData as FirestoreUpdateData,
	updateDoc as firestoreUpdateDoc,
	where as firestoreWhere,
	getDoc,
	getDocs,
	OrderByDirection,
	Query,
	QueryConstraint,
	QuerySnapshot,
	setDoc,
	Unsubscribe,
	WithFieldValue,
	writeBatch,
} from "firebase/firestore";
import { firestore } from "./config.client";

export class FirestoreWrapper<
	Type extends Collections | SubCollections,
	Key extends Exclude<
		FieldPath<CollectionType[Type]>,
		(typeof CollectionIDs)[Type]
	>,
> {
	private readonly collectionName: Collections | SubCollections;
	private collectionPath: string | undefined;
	private _constraint: QueryConstraint | null = null;

	get constraint(): QueryConstraint | null {
		return this._constraint;
	}

	set constraint(constraint: QueryConstraint | null) {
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

	getDocs(query: Query<CollectionType[Type]> = this.query()) {
		return getDocs(query);
	}

	setDoc(id: DocID, data: WithFieldValue<CollectionType[Type]>) {
		return setDoc(this.ref(id), { ...data });
	}

	updateDoc(
		id: DocID,
		data:
			| Partial<CollectionType[Type]>
			| DeepPartial<CollectionType[Type]>
			| UpdateData<CollectionType[Type]>,
	) {
		return firestoreUpdateDoc(
			this.ref(id),
			objectToDottedKeys(data) as FirestoreUpdateData<
				CollectionType[Type]
			>,
		);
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

	where(
		fieldPath: Key | FieldValue,
		opStr: Operator<CollectionType[Type], Key>,
		value: WhereValue<CollectionType[Type], Key>,
	) {
		return firestoreWhere(fieldPath as string, opStr, value);
	}

	orderBy(fieldPath: Key, directionStr?: OrderByDirection) {
		return firestoreOrderBy(fieldPath as string, directionStr);
	}

	limit(limit: number) {
		return firestoreLimit(limit);
	}

	startAt(...fieldValues: unknown[]) {
		return firestoreStartAt(...fieldValues);
	}

	endAt(...fieldValues: unknown[]) {
		return firestoreEndAt(...fieldValues);
	}

	onSnapshot<
		Ref extends
			| Query<CollectionType[Type]>
			| DocumentReference<CollectionType[Type]> = Query<
			CollectionType[Type]
		>,
	>(
		cb: (
			snapshot: Ref extends Query<CollectionType[Type]>
				? QuerySnapshot<CollectionType[Type]>
				: DocumentSnapshot<CollectionType[Type]>,
		) => void,
		ref?: Ref,
	): Unsubscribe {
		if (!ref || ref.type === "query")
			return firestoreOnSnapshot(
				(ref ?? this.query()) as Query<CollectionType[Type]>,
				cb as (snapshot: QuerySnapshot<CollectionType[Type]>) => void,
			);

		return firestoreOnSnapshot(
			ref as DocumentReference<CollectionType[Type]>,
			cb as (snapshot: DocumentSnapshot<CollectionType[Type]>) => void,
		);
	}
}
