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
	CollectionReference,
	DocumentData,
	DocumentReference,
	DocumentSnapshot,
	FieldValue,
	OrderByDirection,
	Query,
	QuerySnapshot,
} from "firebase-admin/firestore";
import { db } from "./config";

export class CollectionFactory<Type extends Collections | SubCollections> {
	private readonly collectionName: Type;
	private collectionRef: CollectionReference<
		CollectionType[Type],
		DocumentData
	>;
	private _query:
		| CollectionReference<CollectionType[Type]>
		| Query<CollectionType[Type]>;

	get query() {
		const query = this._query;
		this._query = this.collectionRef;
		return query;
	}

	private set query(
		query:
			| CollectionReference<CollectionType[Type]>
			| Query<CollectionType[Type]>,
	) {
		this._query = query;
	}

	constructor(collection: Type) {
		this.collectionName = collection;
		this.collectionRef = db
			.collection(collection)
			.withConverter(Convertor.serverConverter(collection));
		this._query = this.collectionRef;
	}

	subCollection(...ids: Array<DocID>) {
		this._query = this.collectionRef = db
			.collection(
				ids.reduce(
					(prev, curr) => prev.replace(":", "/" + curr + "/"),
					this.collectionName,
				),
			)
			.withConverter(Convertor.serverConverter(this.collectionName));

		return this;
	}

	async deleteCollection(batchSize: number = 10) {
		const snapshot = await this.collectionRef.limit(batchSize).get();
		if (snapshot.size === 0) return;

		const batch = db.batch();
		snapshot.docs.forEach((doc) => {
			batch.delete(doc.ref);
		});
		await batch.commit();

		process.nextTick(() => {
			this.deleteCollection(batchSize);
		});
	}

	doc(id?: DocID) {
		return id ? this.collectionRef.doc(id) : this.collectionRef.doc();
	}

	get<ID extends DocID>(
		id: ID,
	): Promise<DocumentSnapshot<CollectionType[Type]>>;
	get(): Promise<QuerySnapshot<CollectionType[Type]>>;

	get(id?: DocID) {
		return id ? this.doc(id).get() : this.query.get();
	}

	async add(
		...data: Omit<CollectionType[Type], (typeof CollectionIDs)[Type]>[]
	) {
		return data.map(async (data) => {
			const docRef = this.doc();
			await docRef.set(data as CollectionType[Type]);
			return docRef;
		});
	}

	set(id: DocID, data: CollectionType[Type]) {
		return this.doc(id).set(data);
	}

	update(
		id: DocID,
		data:
			| Partial<CollectionType[Type]>
			| DeepPartial<CollectionType[Type]>
			| UpdateData<CollectionType[Type]>,
	) {
		return this.doc(id).update({ ...objectToDottedKeys(data) });
	}

	getAll<CType extends CollectionType[Type]>(
		...ref: DocumentReference<CType, DocumentData>[]
	) {
		return db.getAll(...ref) as Promise<
			DocumentSnapshot<CType, DocumentData>[]
		>;
	}

	where<Key extends FieldPath<CollectionType[Type]>>(
		fieldPath: Key | FieldValue,
		opStr: Operator<CollectionType[Type], Key>,
		value: WhereValue<CollectionType[Type], Key>,
	) {
		this.query = this.collectionRef.where(
			fieldPath as string,
			opStr,
			value,
		);
		return this;
	}

	and<Key extends FieldPath<CollectionType[Type]>>(
		fieldPath: Key | FieldValue,
		opStr: Operator<CollectionType[Type], Key>,
		value: WhereValue<CollectionType[Type], Key>,
	) {
		this.query = this.collectionRef.where(
			fieldPath as string,
			opStr,
			value,
		);
		return this;
	}

	orderBy<Key extends FieldPath<CollectionType[Type]>>(
		fieldPath: Key,
		directionStr?: OrderByDirection,
	) {
		this.query = this.query.orderBy(fieldPath as string, directionStr);
		return this;
	}

	limit(limit: number) {
		this.query = this.query.limit(limit);
		return this;
	}
}

export const productCollection = new CollectionFactory<Collections.Product>(
	Collections.Product,
);
export const orderCollection = new CollectionFactory(Collections.Order);
export const adminProfileCollection = new CollectionFactory(
	Collections.AdminProfile,
);
export const clientProfileCollection = new CollectionFactory(
	Collections.UserProfile,
);
export const deliveryBoyProfileCollection = new CollectionFactory(
	Collections.DeliveryBoyProfile,
);
export const deliveryBoyCollection = new CollectionFactory(
	Collections.DeliveryBoyProfile,
);

export const vehicleCollection = new CollectionFactory(Collections.Vehicle);

export const cartCollection = new CollectionFactory(SubCollections.Cart);
export const addressCollection = new CollectionFactory(SubCollections.Address);

export const assignmentCollection = new CollectionFactory(
	Collections.Assignment,
);
