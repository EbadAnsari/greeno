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
