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
	FieldPath as FirestoreFieldPath,
	limit as firestoreLimit,
	onSnapshot as firestoreOnSnapshot,
	orderBy as firestoreOrderBy,
	query as firestoreQuery,
	startAfter as firestoreStartAfter,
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
	Collection extends CollectionType[Type],
	Key extends Exclude<FieldPath<Collection>, (typeof CollectionIDs)[Type]>,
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
			queryConstraint?: FirestoreWrapper<
				Type,
				Collection,
				Key
			>["constraint"];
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
		) as CollectionReference<Collection>;
	}

	addDoc(document: Omit<Collection, (typeof CollectionIDs)[Type]>) {
		return addDoc(this.collection(), { ...document });
	}

	addDocs(documents: Collection[]) {
		return documents.map((document) => this.addDoc(document));
	}

	getDoc(id: DocID) {
		return getDoc(this.ref(id));
	}

	getDocs(query: Query<Collection> = this.query()) {
		return getDocs(query);
	}

	setDoc(id: DocID, data: WithFieldValue<Collection>) {
		return setDoc(this.ref(id), { ...data });
	}

	updateDoc(
		id: DocID,
		data:
			| Partial<Collection>
			| DeepPartial<Collection>
			| UpdateData<Collection>,
	) {
		return firestoreUpdateDoc(
			this.ref(id),
			objectToDottedKeys(data) as FirestoreUpdateData<Collection>,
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
		opStr: Operator<Collection, Key>,
		value: WhereValue<Collection, Key>,
	) {
		return firestoreWhere(fieldPath as string, opStr, value);
	}

	orderBy(
		fieldPath: FirestoreFieldPath | Key | "__name__",
		directionStr?: OrderByDirection,
	) {
		return firestoreOrderBy(fieldPath as string, directionStr);
	}

	limit(limit: number) {
		return firestoreLimit(limit);
	}

	startAt(...fieldValues: unknown[]) {
		return firestoreStartAt(...fieldValues);
	}

	startAfter(snapshot: DocumentSnapshot<Collection>) {
		return firestoreStartAfter(snapshot);
	}

	endAt(...fieldValues: unknown[]) {
		return firestoreEndAt(...fieldValues);
	}

	onSnapshot<
		Ref extends Query<Collection> | DocumentReference<Collection> =
			Query<Collection>,
	>(
		cb: (
			snapshot: Ref extends Query<Collection>
				? QuerySnapshot<Collection>
				: DocumentSnapshot<Collection>,
		) => void,
		ref?: Ref,
	): Unsubscribe {
		if (!ref || ref.type === "query")
			return firestoreOnSnapshot(
				(ref ?? this.query()) as Query<Collection>,
				cb as (snapshot: QuerySnapshot<Collection>) => void,
			);

		return firestoreOnSnapshot(
			ref as DocumentReference<Collection>,
			cb as (snapshot: DocumentSnapshot<Collection>) => void,
		);
	}
}
