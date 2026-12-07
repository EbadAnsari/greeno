import z from "zod";

export function nonempty<
	T extends z.ZodObject,
	M extends z.util.Mask<keyof z.infer<T>>,
>(
	this: T,
	omit?: M & Record<Exclude<keyof M, keyof z.infer<T>>, never>,
	message: string = `At least one field must be required except ${Object.keys(omit ?? {}).join(",")}.`,
): T {
	const omitedKeys = Object.keys(omit ?? {});

	return this.refine(
		(data) =>
			Object.values(data).some((key) => {
				console.log(key);
				console.assert(typeof key === "string", "Key is not string");

				return !omitedKeys.includes(key as string);
			}),
		{
			message,
		},
	);
}