import { DeepPartial } from "../utility";
import { UpdateData } from "./firestore.utils";

function flatten(
	object: object,
	parent: string,
	result: Record<string, unknown>,
): void {
	for (const [key, value] of Object.entries(object)) {
		const path = parent ? `${parent}.${key}` : key;
		if (
			value !== null &&
			typeof value === "object" &&
			!Array.isArray(value) &&
			Object.getPrototypeOf(value) === Object.prototype
		)
			flatten(value, path, result);
		else result[path] = value;
	}
}

export function objectToDottedKeys<T extends object>(
	object: Partial<T> | DeepPartial<T> | UpdateData<T>,
): UpdateData<T> {
	const result = {} as UpdateData<T>;
	flatten(object, "", result);
	console.log(result);
	return result;
}
