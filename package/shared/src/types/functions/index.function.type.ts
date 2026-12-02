export * from "./admin.function.type";
export * from "./client/client.function.type";
export * from "./delivery/delivery.function.type";

export type Response<T = null | undefined> = Promise<
	{
		success: true;
	} & T
>;
