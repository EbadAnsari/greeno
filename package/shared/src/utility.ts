export type NonNullableProperties<T> = { [P in keyof T]-?: NonNullable<T[P]> };
export type Vomit<T, K extends keyof T> = T extends any ? Omit<T, K> : never;
export type ArrayElement<T> = T extends readonly (infer U)[]
	? U
	: T extends infer U
		? U
		: never;
export type CExtract<T, K extends T> = Extract<T, K>;
export type DeepPartial<T> = T extends object
	? { [P in keyof T]?: DeepPartial<T[P]> }
	: T;
