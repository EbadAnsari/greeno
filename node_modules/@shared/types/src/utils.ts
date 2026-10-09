export interface FieldValue {
	isEqual(other: FieldValue): boolean;
}

export interface DeleteField extends FieldValue {}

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
export type DocID = string;
export type UserID = DocID;

export type Date = FieldValue | Timestamp;

export function removeUndefined(data: any): any {
	if (data === null || typeof data !== "object" || Array.isArray(data)) {
		return data;
	}

	return Object.fromEntries(
		Object.entries(data)
			.filter(([, value]) => value !== undefined)
			.map(([key, value]) => [
				key,
				value !== null &&
				typeof value === "object" &&
				value.constructor === Object
					? removeUndefined(value)
					: value,
			]),
	);
}
