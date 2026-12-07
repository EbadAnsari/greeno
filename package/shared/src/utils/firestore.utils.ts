import z from "zod";

export interface FieldValue {
	isEqual(other: FieldValue): boolean;
}

export interface DeleteField extends FieldValue { }

export declare class Timestamp {
	readonly seconds: number;
	readonly nanoseconds: number;
	static now(): Timestamp;
	static fromDate(date: Date): Timestamp;
	static fromMillis(milliseconds: number): Timestamp;
	constructor(seconds: number, nanoseconds: number);
	toDate(): Date;
	toMillis(): number;
	isEqual(other: Timestamp): boolean;
	toString(): string;
	toJSON(): {
		seconds: number;
		nanoseconds: number;
		type: string;
	};
	static fromJSON(json: object): Timestamp;
	valueOf(): string;
}

export const DocIDSchema = z.string().min(1, "Id never be empty");
export type DocID = z.infer<typeof DocIDSchema>;

export type Date = FieldValue | Timestamp;

type Primitive = string | number | boolean | undefined | null;

type AddPrefixToKeys<
	Prefix extends string,
	T extends Record<string, unknown>,
> = {
		[K in keyof T & string as `${Prefix}.${K}`]+?: T[K];
	};

export type ChildUpdateFields<K extends string, V> =
	V extends Record<string, unknown>
	? AddPrefixToKeys<K, UpdateData<V>>
	: never;

export type UnionToIntersection<U> = (
	U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
	? I
	: never;

export type NestedUpdateFields<T extends Record<string, unknown>> =
	UnionToIntersection<
		{
			[K in keyof T & string]: ChildUpdateFields<K, T[K]>;
		}[keyof T & string]
	>;

// export type UpdateData<T> = T extends Primitive
// 	? T
// 	: T extends {}
// 		? {
// 				[K in keyof T]?: UpdateData<T[K]> | FieldValue;
// 			} & NestedUpdateFields<T>
// 		: Partial<T>;

export type UpdateData<T> = Partial<{
	[K in FieldPath<T>]: FieldPathType<T, K>;
}>;

type NonArrayFilterOp = "<" | "<=" | "==" | "!=" | ">=" | ">" | "in" | "not-in";

type ArrayFilterOp = "array-contains" | "array-contains-any";

export type FieldPath<T> = {
	[K in keyof T & string]-?: NonNullable<T[K]> extends readonly (infer U)[]
	? K | `${K}.${number}` | `${K}.${number}.${FieldPath<U>}`
	: NonNullable<T[K]> extends object
	? K | `${K}.${FieldPath<NonNullable<T[K]>>}`
	: K;
}[keyof T & string];

export type FieldPathType<
	T,
	P extends string,
> = P extends `${infer K}.${infer Rest}`
	? K extends keyof T
	?
	| FieldPathType<NonNullable<T[K]>, Rest>
	| (undefined extends T[K] ? undefined : never)
	: never
	: P extends keyof T
	? T[P]
	: never;

export type Operator<T, Key extends FieldPath<T>> =
	FieldPathType<T, Key> extends Array<any> ? ArrayFilterOp : NonArrayFilterOp;

export type WhereValue<T, Key extends FieldPath<T>> = FieldPathType<T, Key>;
