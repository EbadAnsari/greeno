import z from "zod";

export function nonnullable<T extends z.ZodObject>(
	this: T,
	message = "Object should not be null.",
) {
	return z.preprocess(
		(data, ctx) => {
			if (data !== null) return data
			ctx.addIssue({
				code: "custom",
				message,
			});
			return z.NEVER;
		},
		this,
	);
}